import { apiFetch } from "./Client.js";

// The five calls every resource in the API supports.
// `apiPath` is the path from formConfigs: "/chapters", "/persons", "/places" ...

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

// PUT /chapters/5         -> update. NOTE: send ALL the fields, see the note below.
export function update(apiPath, id, values) {
    return apiFetch(`${apiPath}/${id}`, { method: "PUT", body: values });
}

// DELETE /chapters/5      -> delete. ("delete" is a reserved word in JavaScript, so it is called remove.)
export function remove(apiPath, id) {
    return apiFetch(`${apiPath}/${id}`, { method: "DELETE" });
}