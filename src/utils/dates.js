// A date from the API can arrive as "2005-09-01" or as [2005, 9, 1],
// depending on how the backend's Jackson mapper is configured.
export function yearOf(date) {
    if (!date) return null;
    return Array.isArray(date) ? date[0] : String(date).slice(0, 4);
}


export function simpleDate(start, end) {
    const from = formatDateNoDay(start);
    const to = formatDateNoDay(end);
    if (from && to) return from === to ? `${from}` : `${from} - ${to}`;
    if (from) return `${from} - present`;
    return "";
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
export function parseDate(date) {
    // The API may send "1997-03-15" or [1997, 3, 15]
    const [year, month, day] = Array.isArray(date) ? date : date.split("-").map(Number);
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
    return parseDate(text).toLocaleDateString("da-DK", { day: "numeric", month: "long", year: "numeric" });
}

// formatDate("1997-03-15") -> "15. marts 1997"
export function formatDateNoDay(text) {
    return parseDate(text).toLocaleDateString("da-DK", { month: "long", year: "numeric" });
}

// "today", "yesterday", "3 days ago", "2 weeks ago", "5 months ago".
// The API only knows the DAY a page was changed, not the time, so days are the smallest unit.
export function timeAgo(date, now = new Date()) {
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const days = Math.round((today - parseDate(date)) / 86400000);

    if (days <= 0) return "today";
    if (days === 1) return "yesterday";
    if (days < 7) return `${days} days ago`;
    if (days < 30) {
        const weeks = Math.floor(days / 7);
        return weeks === 1 ? "1 week ago" : `${weeks} weeks ago`;
    }
    if (days < 365) {
        const months = Math.floor(days / 30);
        return months === 1 ? "1 month ago" : `${months} months ago`;
    }
    const years = Math.floor(days / 365);
    return years === 1 ? "1 year ago" : `${years} years ago`;
}