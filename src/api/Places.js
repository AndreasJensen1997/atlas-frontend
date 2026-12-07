import {apiFetch} from "./Client.js";

export function getPlaces() {
    return apiFetch("/places"); // -> liste af PersonResponseDTO (kun dine egne)
}
