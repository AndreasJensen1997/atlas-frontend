// ===== IMPORTS =====
import { apiFetch } from "./Client.js";

// ===== CURRENT USER =====

export function getCurrentUser() {
    return apiFetch("/users/current");
}
