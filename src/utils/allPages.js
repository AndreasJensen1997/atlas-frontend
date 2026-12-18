// ===== IMPORTS =====
import { getAll } from "../api/resources.js";
import formConfigs from "./formConfigs.js";

// ===== CONSTANTS =====
export const TYPES = [
    { key: "chapter", singular: "Chapter" },
    { key: "story", singular: "Story" },
    { key: "memory", singular: "Memory" },
    { key: "artifact", singular: "Artifact" },
    { key: "person", singular: "Person" },
    { key: "place", singular: "Place" },
];

// ===== HELPERS =====

// One request per type, all at once: [chapters, stories, ...]
export function getEverything() {
    return Promise.all(TYPES.map((type) => getAll(formConfigs[type.key].apiPath)));
}

// [chapters, stories, ...] → one flat list of pages
export function flattenPages(everything) {
    return everything.flatMap((list, index) =>
        list.map((item) => ({
            id: item.id,
            type: TYPES[index].key,
            typeLabel: TYPES[index].singular,
            title: item.title ?? item.name,
        }))
    );
}
