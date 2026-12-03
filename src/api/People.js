import {apiFetch} from "./Client.js";

export function getPeople() {
    return apiFetch("/persons"); // -> liste af PersonResponseDTO (kun dine egne)
}
