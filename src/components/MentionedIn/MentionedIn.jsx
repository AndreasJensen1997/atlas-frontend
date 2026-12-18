import { Link } from "react-router-dom";
import { apiFetch } from "../../api/Client.js";
import { useFetch } from "../../hooks/useFetch.js";
import { getEverything, flattenPages } from "../../utils/allPages.js";
import styles from "./MentionedIn.module.css";

function MentionedIn({ pageType, id }) {
    const { data: mentions } = useFetch(
        () => apiFetch(`/mentions/target/${pageType}/${id}`),
        [],
        [pageType, id]
    );
    const { data: everything } = useFetch(getEverything, null);

    // Nothing to show (yet): render nothing
    if (!mentions || !everything || mentions.length === 0) return null;

    // "person-5" → the page, so we can show its title
    const pages = new Map(flattenPages(everything).map((p) => [`${p.type}-${p.id}`, p]));

    // One entry per page that mentions this one, with the words it used
    const groups = new Map();
    for (const m of mentions) {
        const key = `${m.ownerType.toLowerCase()}-${m.ownerId}`;
        const page = pages.get(key);
        if (!page) continue;                       // page not found: skip it

        if (!groups.has(key)) groups.set(key, { page, words: [] });
        const { words } = groups.get(key);
        if (!words.includes(m.selectedText)) words.push(m.selectedText);
    }

    if (groups.size === 0) return null;

    return (
        <section className={styles.root}>
            <h2 className={styles.label}>MENTIONED IN</h2>
            <ul className={styles.list}>
                {[...groups.entries()].map(([key, { page, words }]) => (
                    <li key={key}>
                        <Link to={`/detail/${page.type}/${page.id}`} className={styles.link}>
                            <span className={styles.title}>{page.title}</span>
                            <span className={styles.words}>as “{words.join("”, “")}”</span>
                            <span className={styles.type}>{page.typeLabel}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default MentionedIn;