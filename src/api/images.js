import { apiFetch } from "./Client.js";

// Returnerer { url: "/uploads/10/abc.png" }
export function uploadImage(file) {
    const formData = new FormData();
    formData.append("image", file); // feltnavnet "image" skal matche backenden
    return apiFetch("/images", { method: "POST", body: formData });
}