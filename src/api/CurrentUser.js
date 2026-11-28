import {apiFetch} from "./Client.js";

export function getCurrentUser() {
    return apiFetch("/users/current"); // -> liste af ChapterResponseDTO (kun dine egne)
}