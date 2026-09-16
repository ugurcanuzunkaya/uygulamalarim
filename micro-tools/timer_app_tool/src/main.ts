/**
 * GlowTimer - Premium Precision Timer (TypeScript Version)
 * Features: Persistence, Custom Sounds (IndexedDB), Categorized Presets, Custom Presets, Looping Alarms
 */

interface Preset {
    name: string;
    h: number;
    m: number;
    s: number;
    cat: string;
}

interface SoundEntry {
    name: string;
    blob: Blob;
}

interface AppState {
    totalSeconds: number;
    remainingSeconds: number;
    isRunning: boolean;
    startTime: number | null;
    endTime: number | null;
    animationId: number | null;
    presets: Preset[];
    customSounds: SoundEntry[];
    selectedSound: string;
    currentFilter: string;
    searchQuery: string;
    alarmInterval: any | null;
}

// --- Constants & State ---
const DEFAULT_PRESETS: Preset[] = [
    { name: '10s', h: 0, m: 0, s: 10, cat: 's' },
    { name: '15s', h: 0, m: 0, s: 15, cat: 's' },
    { name: '30s', h: 0, m: 0, s: 30, cat: 's' },
    { name: '60s', h: 0, m: 1, s: 0, cat: 's' },
    { name: '120s', h: 0, m: 2, s: 0, cat: 's' },
    { name: '1m', h: 0, m: 1, s: 0, cat: 'm' },
    { name: '5m', h: 0, m: 5, s: 0, cat: 'm' },
    { name: '25m', h: 0, m: 25, s: 0, cat: 'm' },
    { name: '60m', h: 0, m: 60, s: 0, cat: 'm' },
    { name: '120m', h: 0, m: 120, s: 0, cat: 'm' },
    { name: '180m', h: 0, m: 180, s: 0, cat: 'm' },
    { name: '1h', h: 1, m: 0, s: 0, cat: 'h' },
    { name: '2h', h: 2, m: 0, s: 0, cat: 'h' },
    { name: '3h', h: 3, m: 0, s: 0, cat: 'h' },
    { name: '5h', h: 5, m: 0, s: 0, cat: 'h' },
    { name: '10h', h: 10, m: 0, s: 0, cat: 'h' },
];

let state: AppState = {
    totalSeconds: 0,
    remainingSeconds: 0,
    isRunning: false,
    startTime: null,
    endTime: null,
    animationId: null,
    presets: [...DEFAULT_PRESETS],
    customSounds: [],
    selectedSound: 'default',
    currentFilter: 'all',
    searchQuery: '',
    alarmInterval: null
};

// --- DOM Elements ---
const el = {
    hh: document.getElementById('input-hh') as HTMLInputElement,
    mm: document.getElementById('input-mm') as HTMLInputElement,
    ss: document.getElementById('input-ss') as HTMLInputElement,
    inputContainer: document.getElementById('input-container') as HTMLElement,
    remainingDisplay: document.getElementById('time-remaining-display') as HTMLElement,
    progressBar: document.getElementById('progress-bar') as unknown as SVGCircleElement,
    startBtn: document.getElementById('start-btn') as HTMLButtonElement,
    pauseBtn: document.getElementById('pause-btn') as HTMLButtonElement,
    resumeBtn: document.getElementById('resume-btn') as HTMLButtonElement,
    resetBtn: document.getElementById('reset-btn') as HTMLButtonElement,
    presetsGrid: document.getElementById('presets-grid') as HTMLElement,
    presetSearch: document.getElementById('preset-search') as HTMLInputElement,
    filterBtns: document.querySelectorAll('.filter-btn'),
    modalOverlay: document.getElementById('modal-overlay') as HTMLElement,
    finishModal: document.getElementById('finish-modal') as HTMLElement,
    continueModal: document.getElementById('continue-modal') as HTMLElement,
    addPresetModal: document.getElementById('add-preset-modal') as HTMLElement,
    settingsModal: document.getElementById('settings-modal') as HTMLElement,
    soundSelect: document.getElementById('sound-select') as HTMLSelectElement,
    audioUpload: document.getElementById('audio-upload') as HTMLInputElement
};

// --- IndexedDB Setup for Audio ---
const DB_NAME = 'GlowTimerDB';
const DB_VERSION = 1;
const STORE_NAME = 'sounds';

async function initDB(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = (e: any) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME, { keyPath: 'name' });
            }
        };
        request.onsuccess = (e: any) => resolve(e.target.result);
        request.onerror = (e: any) => reject(e.target.error);
    });
}

async function saveSound(name: string, blob: Blob): Promise<void> {
    const db = await initDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.put({ name, blob });
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
}

async function getSounds(): Promise<SoundEntry[]> {
    const db = await initDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const request = store.getAll();
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

// --- Audio Engine ---
const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();

function playDefaultChime() {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.5);
    
    gain.gain.setValueAtTime(0.5, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.5);
}

async function startAlarmLoop() {
    if (state.alarmInterval) return;

    const playOne = async () => {
        if (state.selectedSound === 'default') {
            playDefaultChime();
        } else {
            const sounds = await getSounds();
            const sound = sounds.find(s => s.name === state.selectedSound);
            if (sound) {
                const arrayBuffer = await sound.blob.arrayBuffer();
                const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);
                const source = audioCtx.createBufferSource();
                source.buffer = audioBuffer;
                source.connect(audioCtx.destination);
                source.start();
            }
        }
    };

    playOne();
    state.alarmInterval = setInterval(playOne, 1500); // Repeat every 1.5s
}

function stopAlarmLoop() {
    if (state.alarmInterval) {
        clearInterval(state.alarmInterval);
        state.alarmInterval = null;
    }
}

// --- Core Logic ---
function updateDisplay() {
    const h = Math.floor(state.remainingSeconds / 3600);
    const m = Math.floor((state.remainingSeconds % 3600) / 60);
    const s = Math.floor(state.remainingSeconds % 60);

    const timeStr = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    el.remainingDisplay.textContent = timeStr;

    // Progress bar
    const dashOffset = 565.48 - (565.48 * (state.remainingSeconds / state.totalSeconds));
    el.progressBar.style.strokeDashoffset = String(isNaN(dashOffset) ? 565.48 : dashOffset);
}

function startTimer() {
    const h = parseInt(el.hh.value) || 0;
    const m = parseInt(el.mm.value) || 0;
    const s = parseInt(el.ss.value) || 0;
    
    state.totalSeconds = h * 3600 + m * 60 + s;
    if (state.totalSeconds <= 0) return;

    state.remainingSeconds = state.totalSeconds;
    state.isRunning = true;
    state.endTime = Date.now() + state.remainingSeconds * 1000;
    
    el.inputContainer.classList.add('hidden');
    el.remainingDisplay.classList.remove('hidden');
    el.startBtn.classList.add('hidden');
    el.pauseBtn.classList.remove('hidden');
    
    savePersistentState();
    animate();
}

function animate() {
    if (!state.isRunning || !state.endTime) return;

    const now = Date.now();
    state.remainingSeconds = Math.max(0, (state.endTime - now) / 1000);
    
    updateDisplay();

    if (state.remainingSeconds <= 0) {
        finish();
    } else {
        state.animationId = requestAnimationFrame(animate);
    }
}

function pauseTimer() {
    state.isRunning = false;
    if (state.animationId) cancelAnimationFrame(state.animationId);
    el.pauseBtn.classList.add('hidden');
    el.resumeBtn.classList.remove('hidden');
    savePersistentState();
}

function resumeTimer() {
    state.isRunning = true;
    state.endTime = Date.now() + state.remainingSeconds * 1000;
    el.resumeBtn.classList.add('hidden');
    el.pauseBtn.classList.remove('hidden');
    savePersistentState();
    animate();
}

function resetTimer() {
    state.isRunning = false;
    if (state.animationId) cancelAnimationFrame(state.animationId);
    state.totalSeconds = 0;
    state.remainingSeconds = 0;
    state.endTime = null;
    
    el.inputContainer.classList.remove('hidden');
    el.remainingDisplay.classList.add('hidden');
    el.startBtn.classList.remove('hidden');
    el.pauseBtn.classList.add('hidden');
    el.resumeBtn.classList.add('hidden');
    
    el.hh.value = '00';
    el.mm.value = '00';
    el.ss.value = '00';
    
    updateDisplay();
    clearPersistentState();
}

function finish() {
    state.isRunning = false;
    startAlarmLoop();
    showModal(el.finishModal);
    clearPersistentState();
}

// --- Persistence ---
function savePersistentState() {
    const data = {
        totalSeconds: state.totalSeconds,
        endTime: state.endTime,
        isRunning: state.isRunning,
        remainingSeconds: state.remainingSeconds,
        customPresets: state.presets.filter(p => p.cat === 'custom'),
        selectedSound: state.selectedSound
    };
    localStorage.setItem('glowtimer_state', JSON.stringify(data));
}

function clearPersistentState() {
    const saved = localStorage.getItem('glowtimer_state');
    const existing = saved ? JSON.parse(saved) : {};
    const data = {
        customPresets: existing.customPresets || [],
        selectedSound: state.selectedSound || existing.selectedSound || 'default'
    };
    localStorage.setItem('glowtimer_state', JSON.stringify(data));
}

async function loadState() {
    const saved = localStorage.getItem('glowtimer_state');
    if (saved) {
        const data = JSON.parse(saved);
        if (data.customPresets) {
            state.presets = [...DEFAULT_PRESETS, ...data.customPresets];
        }
        if (data.selectedSound) {
            state.selectedSound = data.selectedSound;
        }
        
        if (data.endTime && data.endTime > Date.now()) {
            state.totalSeconds = data.totalSeconds;
            state.endTime = data.endTime;
            state.remainingSeconds = (data.endTime - Date.now()) / 1000;
            showModal(el.continueModal);
        }
    }
    renderPresets();
    await refreshSoundSelect();
}

async function refreshSoundSelect() {
    const sounds = await getSounds();
    el.soundSelect.innerHTML = '<option value="default">Default Chime</option>';
    sounds.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s.name;
        opt.textContent = s.name;
        if (state.selectedSound === s.name) opt.selected = true;
        el.soundSelect.appendChild(opt);
    });
    // Ensure default is selected if nothing else is
    if (!state.selectedSound || state.selectedSound === 'default') {
        el.soundSelect.value = 'default';
    } else {
        el.soundSelect.value = state.selectedSound;
    }
}

// --- Presets ---
function renderPresets() {
    el.presetsGrid.innerHTML = '';
    const filtered = state.presets.filter(p => {
        const matchesFilter = state.currentFilter === 'all' || p.cat === state.currentFilter;
        const matchesSearch = p.name.toLowerCase().includes(state.searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'preset-card';
        const timeStr = `${p.h > 0 ? p.h + 'h ' : ''}${p.m > 0 ? p.m + 'm ' : ''}${p.s > 0 ? p.s + 's' : ''}`;
        card.innerHTML = `
            <span class="time">${timeStr}</span>
            <span class="label">${p.name}</span>
        `;
        card.onclick = () => {
            el.hh.value = String(p.h).padStart(2, '0');
            el.mm.value = String(p.m).padStart(2, '0');
            el.ss.value = String(p.s).padStart(2, '0');
        };
        el.presetsGrid.appendChild(card);
    });
}

// --- Modals ---
function showModal(modal: HTMLElement) {
    el.modalOverlay.classList.remove('hidden');
    modal.classList.remove('hidden');
}

function hideModals() {
    el.modalOverlay.classList.add('hidden');
    el.finishModal.classList.add('hidden');
    el.continueModal.classList.add('hidden');
    el.addPresetModal.classList.add('hidden');
    el.settingsModal.classList.add('hidden');
    stopAlarmLoop();
}

// --- Event Listeners ---
el.startBtn.onclick = startTimer;
el.pauseBtn.onclick = pauseTimer;
el.resumeBtn.onclick = resumeTimer;
el.resetBtn.onclick = resetTimer;

el.presetSearch.oninput = (e: any) => {
    state.searchQuery = e.target.value;
    renderPresets();
};

el.filterBtns.forEach(btn => {
    (btn as HTMLButtonElement).onclick = () => {
        el.filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.currentFilter = (btn as HTMLButtonElement).dataset.filter || 'all';
        renderPresets();
    };
});

(document.getElementById('settings-btn') as HTMLButtonElement).onclick = () => {
    showModal(el.settingsModal);
};

el.audioUpload.onchange = async (e: any) => {
    const file = e.target.files[0];
    if (file) {
        await saveSound(file.name, file);
        state.selectedSound = file.name;
        await refreshSoundSelect();
        savePersistentState();
    }
};

el.soundSelect.onchange = (e: any) => {
    state.selectedSound = e.target.value;
    savePersistentState();
};

(document.getElementById('add-preset-btn') as HTMLButtonElement).onclick = () => showModal(el.addPresetModal);

(document.getElementById('save-preset-btn') as HTMLButtonElement).onclick = () => {
    const nameInput = document.getElementById('new-preset-name') as HTMLInputElement;
    const name = nameInput.value || 'Custom';
    const h = parseInt((document.getElementById('new-hh') as HTMLInputElement).value) || 0;
    const m = parseInt((document.getElementById('new-mm') as HTMLInputElement).value) || 0;
    const s = parseInt((document.getElementById('new-ss') as HTMLInputElement).value) || 0;
    
    const newPreset: Preset = { name, h, m, s, cat: 'custom' };
    state.presets.push(newPreset);
    savePersistentState();
    renderPresets();
    hideModals();
};

(document.getElementById('continue-yes') as HTMLButtonElement).onclick = () => {
    state.isRunning = true;
    hideModals();
    el.inputContainer.classList.add('hidden');
    el.remainingDisplay.classList.remove('hidden');
    el.startBtn.classList.add('hidden');
    el.pauseBtn.classList.remove('hidden');
    animate();
};

(document.getElementById('continue-no') as HTMLButtonElement).onclick = () => {
    resetTimer();
    hideModals();
};

(document.getElementById('close-finish-modal') as HTMLButtonElement).onclick = () => {
    hideModals();
    resetTimer(); // Let user enter new timer
};
(document.getElementById('cancel-preset-btn') as HTMLButtonElement).onclick = hideModals;
(document.getElementById('close-settings') as HTMLButtonElement).onclick = hideModals;

// Init
window.onload = loadState;
