const BASE_URL = import.meta.env.VITE_API_URL;

// Billeder ligger på backendens domæne, ikke frontendens. Derfor skal src
// bygges med backendens origin, fx "https://atlas.andreasjensen.dk".
export const API_ORIGIN = BASE_URL ? new URL(BASE_URL).origin : "";
export const imageSrc = (url) => (url ? `${API_ORIGIN}${url}` : null);

// En fejl fra API'et, med statuskode så koden kan reagere forskelligt på 401, 409 osv.
export class ApiError extends Error {
    constructor(status, message) {
        super(message);
        this.status = status;
    }
}

export async function apiFetch(path, { method = "GET", body } = {}) {
    const headers = {};
    const isFormData = body instanceof FormData;

    if (body !== undefined && !isFormData) {
        headers["Content-Type"] = "application/json";
    }

    const token = localStorage.getItem("token");
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${BASE_URL}/api/v1${path}`, {
        method,
        headers,
         body: body === undefined ? undefined : isFormData ? body : JSON.stringify(body),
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