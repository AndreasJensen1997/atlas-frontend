// ===== CONSTANTS =====
const BASE_URL = import.meta.env.VITE_API_URL;

// ===== IMAGES =====

// Pictures live on the backend's domain, so their src is built with the backend's origin
export const API_ORIGIN = BASE_URL ? new URL(BASE_URL).origin : "";
export const imageSrc = (url) => (url ? `${API_ORIGIN}${url}` : null);

// ===== ERRORS =====

// An error from the API, with its status code, so the code can react differently to 401, 409 and so on
export class ApiError extends Error {
    constructor(status, message) {
        super(message);
        this.status = status;
    }
}

// ===== FETCH =====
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

    // Some answers have no JSON body, so that must not break
    const data = await response.json().catch(() => null);

    if (!response.ok) {
        // The API always answers with { "error": "..." }
        if (response.status === 401 && !path.startsWith("/auth/")) {
            localStorage.removeItem("token");
            window.location.assign("/login");
        }
        throw new ApiError(response.status, data?.error ?? "Something went wrong");
    }

    return data;
}
