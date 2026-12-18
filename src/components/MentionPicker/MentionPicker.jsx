// ===== IMPORTS =====
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useFetch } from "../../hooks/useFetch.js";
import { getEverything, flattenPages } from "../../utils/allPages.js";
import styles from "./MentionPicker.module.css";

// exclude: { type, id } of the page being edited, so a page cannot link to itself
function MentionPicker({ selectedText, exclude, onPick, onClose }) {

    // ===== STATE =====
    const [query, setQuery] = useState("");

    // ===== REFS =====
    const inputRef = useRef(null);

    // ===== DATA =====
    const { data: everything, loading, error } = useFetch(getEverything, null);

    // ===== EFFECTS =====

    // Focus the search field when the pop-up opens, close on Escape
    useEffect(() => {
        inputRef.current?.focus();
        function onKeyDown(e) {
            if (e.key === "Escape") onClose();
        }
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [onClose]);

    // ===== DERIVED VALUES =====
    const pages = everything
        ? flattenPages(everything).filter((p) => !(p.type === exclude.type && String(p.id) === String(exclude.id)))
        : [];

    const text = query.trim().toLowerCase();
    const results = pages.filter((p) => p.title.toLowerCase().includes(text)).slice(0, 8);

    // ===== RENDER =====

    // A portal puts the pop-up in <body>, outside the <form>, so Enter in the search field cannot submit the form
    return createPortal(
        <div className={styles.overlay} onMouseDown={onClose}>
            <div
                className={styles.dialog}
                role="dialog"
                aria-modal="true"
                aria-label="Link to a page"
                onMouseDown={(e) => e.stopPropagation()}
            >
                <h2 className={styles.title}>Link “{selectedText.slice(0, 40)}” to…</h2>

                <input
                    ref={inputRef}
                    className={styles.input}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search your pages…"
                />

                {loading && <p className={styles.message}>Loading…</p>}
                {error && <p className={styles.message} role="alert">{error}</p>}
                {!loading && !error && results.length === 0 && <p className={styles.message}>No pages found</p>}

                <ul className={styles.list}>
                    {results.map((page) => (
                        <li key={`${page.type}-${page.id}`}>
                            <button type="button" className={styles.result} onClick={() => onPick(page)}>
                                <span className={styles.resultTitle}>{page.title}</span>
                                <span className={styles.resultType}>{page.typeLabel}</span>
                            </button>
                        </li>
                    ))}
                </ul>

                <button type="button" className={styles.cancel} onClick={onClose}>Cancel</button>
            </div>
        </div>,
        document.body
    );
}

export default MentionPicker;
