// ===== IMPORTS =====
import { apiFetch } from "./Client.js";

// ===== AUTH =====

export function login(email, password) {
    return apiFetch("/auth/login", { method: "POST", body: { email, password } }); // -> { token }
}

export function register(name, email, password, passwordCheck) {
    return apiFetch("/auth/register", { method: "POST", body: { name, email, password, passwordCheck } });
}

