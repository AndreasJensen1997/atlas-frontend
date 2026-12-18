// ===== IMPORTS =====
import { apiFetch } from "./Client.js";

// ===== RESOURCES =====

// The five calls every resource supports. apiPath comes from formConfigs: "/chapters", "/persons" …

// GET /chapters           -> a list of your own
export function getAll(apiPath) {
    return apiFetch(apiPath);
}

// GET /chapters/5         -> one
export function getOne(apiPath, id) {
    return apiFetch(`${apiPath}/${id}`);
}

// POST /chapters          -> create
export function create(apiPath, values) {
    return apiFetch(apiPath, { method: "POST", body: values });
}

// PUT /chapters/5         -> update. Send all the fields.
export function update(apiPath, id, values) {
    return apiFetch(`${apiPath}/${id}`, { method: "PUT", body: values });
}

// DELETE /chapters/5      -> delete (called remove, because delete is a reserved word)
export function remove(apiPath, id) {
    return apiFetch(`${apiPath}/${id}`, { method: "DELETE" });
}
