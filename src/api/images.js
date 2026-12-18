// ===== IMPORTS =====
import { apiFetch } from "./Client.js";

// ===== IMAGES =====

// Returns { url: "/uploads/10/abc.png" }
export function uploadImage(file) {
    const formData = new FormData();
    formData.append("image", file); // the field name must match the backend
    return apiFetch("/images", { method: "POST", body: formData });
}
