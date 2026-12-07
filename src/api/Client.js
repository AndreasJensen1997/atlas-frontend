const BASE_URL = import.meta.env.VITE_API_URL;

// En fejl fra API'et, med statuskode så koden kan reagere forskelligt på 401, 409 osv.
export class ApiError extends Error {
    constructor(status, message) {
        super(message);
        this.status = status;
    }
}

export async function apiFetch(path, { method = "GET", body } = {}) {
    const headers = {};

    if (body !== undefined) {
        headers["Content-Type"] = "application/json";
    }

    // Tokenet gemmes ved login. Vi diskuterer, hvor det bør ligge, i et senere trin.
    const token = localStorage.getItem("token");
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${BASE_URL}/api/v1${path}`, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    // Nogle svar har ingen JSON-krop, så vi må ikke lade det gå i stykker.
    const data = await response.json().catch(() => null);

    if (!response.ok) {
        // Dit API svarer altid med { "error": "..." }
        if (response.status === 401 && !path.startsWith("/auth/")) {
            localStorage.removeItem("token");
            window.location.assign("/login");
        }
        throw new ApiError(response.status, data?.error ?? "Something went wrong");
    }

    return data;
}