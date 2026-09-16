import logging

import easyocr

from app.core.config import settings

logger = logging.getLogger(__name__)


class OCRService:
    _instance = None
    _reader = None

    @classmethod
    def get_instance(cls):
        if cls._instance is None:
            cls._instance = OCRService()
        return cls._instance

    def load_model(self):
        try:
            logger.info("Loading EasyOCR model...")
            self._reader = easyocr.Reader(settings.OCR_LANGUAGES, gpu=settings.USE_GPU)
            logger.info("EasyOCR model loaded successfully.")
        except Exception as e:
            logger.error(f"Failed to load EasyOCR model: {e}")
            self._reader = None

    def get_reader(self):
        if self._reader is None:
            # Try to load if not loaded? Or just return None
            pass
        return self._reader


ocr_service = OCRService.get_instance()
