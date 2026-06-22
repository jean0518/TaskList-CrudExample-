function getEnvVar(key: string, fallback?: string): string {
    const value = import.meta.env[key] ?? fallback;
    if (!value) {
        throw new Error(
            `[ENV] ${key} no está definida. ` +
            `Crea un archivo .env basado en .env.example con esta variable.`
        );
    }
    return value as string;
}

export const API_BASE_URL = getEnvVar("VITE_API_BASE_URL");

export const API_ENDPOINTS = {
    TODOS: {
        LIST: `${API_BASE_URL}/taskExample`,
        DETAIL: (id: number) => `${API_BASE_URL}/taskExample/${id}`,
        CREATE: `${API_BASE_URL}/taskExample`,
        UPDATE: (id: string) => `${API_BASE_URL}/taskExample/${id}`,
        DELETE: (id: string) => `${API_BASE_URL}/taskExample/${id}`,
    },
    
} as const; 