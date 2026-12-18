// ===== PROMPT TYPES =====
export const PROMPT_TYPES = [
    { key: "all", label: "All" },
    { key: "chapter", label: "Chapter" },
    { key: "story", label: "Story" },
    { key: "memory", label: "Memory" },
    { key: "artifact", label: "Artifact" },
    { key: "person", label: "Person" },
    { key: "place", label: "Place" },
];

// ===== INSTRUCTIONS =====

// Sent to the API as prompt when "New prompt" is pressed
export const INSTRUCTIONS = {
    all: "Write one short writing prompt that helps someone remember and write about something from their life. Reply with only the prompt.",
    chapter: "Write one short writing prompt that helps someone describe a chapter of their life, like their school years or a first job. Reply with only the prompt.",
    story: "Write one short writing prompt that helps someone tell a story from their life. Reply with only the prompt.",
    memory: "Write one short writing prompt that helps someone describe one specific memory in detail. Reply with only the prompt.",
    artifact: "Write one short writing prompt that helps someone write about an object that matters to them. Reply with only the prompt.",
    person: "Write one short writing prompt that helps someone write about a person who matters to them. Reply with only the prompt.",
    place: "Write one short writing prompt that helps someone write about a place they remember. Reply with only the prompt.",
};
