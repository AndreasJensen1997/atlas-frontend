import {apiFetch} from "./Client.js";

export function getChapters() {
    return apiFetch("/chapters"); // -> liste af ChapterResponseDTO (kun dine egne)
}

