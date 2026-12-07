import {apiFetch} from "./Client.js";

export function getCurrentUser() {
    return apiFetch("/users/current"); 
}