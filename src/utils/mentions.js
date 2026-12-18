// ===== SPLIT TEXT INTO LINKS =====

// Cuts content into plain text and linked text. Returns a list like:
//   [{ text: "I met " }, { text: "Maya", mention: {...} }, { text: " in Nørrebro." }]
export function splitIntoParts(content, mentions) {
    if (!content) return [];

    // The mentions must be handled from left to right
    const sorted = [...mentions].sort((a, b) => a.startIndex - b.startIndex);

    const parts = [];
    let cursor = 0; // how far into the text we have come

    for (const mention of sorted) {
        const { startIndex, endIndex, selectedText } = mention;

        // Skip a mention that cannot be trusted:
        const overlapsPrevious = startIndex < cursor;          // two links on the same letters
        const outsideText = endIndex > content.length;         // the text got shorter
        const textHasChanged = content.slice(startIndex, endIndex) !== selectedText; // other letters there now
        if (overlapsPrevious || outsideText || textHasChanged) continue;

        // Plain text before the link
        if (startIndex > cursor) {
            parts.push({ text: content.slice(cursor, startIndex) });
        }
        // The link itself
        parts.push({ text: content.slice(startIndex, endIndex), mention });
        cursor = endIndex;
    }

    // Whatever is left after the last link
    if (cursor < content.length) {
        parts.push({ text: content.slice(cursor) });
    }
    return parts;
}

// ===== MOVE LINKS WITH AN EDIT =====

// Moves mentions along with an edit, so they keep pointing at the same words.
// Returns the mentions that survived, with new startIndex/endIndex.
// A mention whose own words were changed (or that was already wrong) is left out.
export function remapMentions(oldText, newText, mentions) {
    oldText = oldText ?? "";
    newText = newText ?? "";
    if (oldText === newText) return mentions;

    // How much is the same at the very start?
    let prefix = 0;
    const shortest = Math.min(oldText.length, newText.length);
    while (prefix < shortest && oldText[prefix] === newText[prefix]) prefix++;

    // How much is the same at the very end? (without overlapping the start)
    let suffix = 0;
    while (
        suffix < shortest - prefix &&
        oldText[oldText.length - 1 - suffix] === newText[newText.length - 1 - suffix]
    ) suffix++;

    const editStart = prefix;                      // the change begins here (in the old text)
    const editEndOld = oldText.length - suffix;    // ...and ends here (in the old text)
    const delta = newText.length - oldText.length; // how much longer/shorter the text got

    const kept = [];
    for (const m of mentions) {
        // A mention that was already wrong before the edit is dead: leave it out
        if (oldText.slice(m.startIndex, m.endIndex) !== m.selectedText) continue;

        let start = m.startIndex;
        let end = m.endIndex;

        if (end <= editStart) {
            // before the edit: stays
        } else if (start >= editEndOld) {
            start += delta;     // after the edit: moves along
            end += delta;
        } else {
            continue;           // the edit touches the linked words
        }

        // Last safety check: are the same letters really there?
        if (newText.slice(start, end) !== m.selectedText) continue;

        kept.push({ ...m, startIndex: start, endIndex: end });
    }
    return kept;
}
