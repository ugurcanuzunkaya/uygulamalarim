export interface ApiRequestOptions {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
    body?: unknown;
    headers?: Record<string, string>;
    isJson?: boolean;
}

export const apiClient = async <T>(endpoint: string, options: ApiRequestOptions = {}): Promise<T> => {
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
    const apiV1 = '/api/v1'; // Standard prefix
    const url = `${baseUrl}${apiV1}${endpoint}`;

    const { method = 'GET', body, headers = {}, isJson = true } = options;

    const fetchOptions: RequestInit = {
        method,
        headers: {
            ...headers,
        },
    };

    if (body) {
        if (body instanceof FormData) {
            fetchOptions.body = body;
        } else if (isJson) {
            fetchOptions.headers = {
                ...fetchOptions.headers,
                'Content-Type': 'application/json',
            };
            fetchOptions.body = JSON.stringify(body);
        } else {
            fetchOptions.body = body as BodyInit;
        }
    }

    try {
        const response = await fetch(url, fetchOptions);

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || errorData.detail || `API Error: ${response.statusText}`);
        }

        return await response.json() as T;
    } catch (error) {
        if (error instanceof Error) {
            throw error;
        }
        throw new Error('An unexpected network error occurred');
    }
};
