// A date from the API can arrive as "2005-09-01" or as [2005, 9, 1],
// depending on how the backend's Jackson mapper is configured.
export function yearOf(date) {
    if (!date) return null;
    return Array.isArray(date) ? date[0] : String(date).slice(0, 4);
}

// "1997 - 2005", "2022 - present", or "" if there is no start date.
export function yearRange(start, end) {
    const from = yearOf(start);
    const to = yearOf(end);
    if (from && to) return from === to ? `${from}` : `${from} - ${to}`;
    if (from) return `${from} - present`;
    return "";
}

// "1997-03-15" -> a Date. Built from its parts so the time zone cannot shift the day.
export function parseDate(text) {
    const [year, month, day] = text.split("-").map(Number);
    return new Date(year, month - 1, day);
}

export function ageFrom(birthDate, today = new Date()) {
    const born = parseDate(birthDate);
    const hadBirthdayThisYear =
        today.getMonth() > born.getMonth() ||
        (today.getMonth() === born.getMonth() && today.getDate() >= born.getDate());
    return today.getFullYear() - born.getFullYear() - (hadBirthdayThisYear ? 0 : 1);
}

// formatDate("1997-03-15") -> "15. marts 1997"
export function formatDate(text) {
    return parseDate(text).toLocaleDateString("da-DK", {day: "numeric", month: "long", year: "numeric"});
}