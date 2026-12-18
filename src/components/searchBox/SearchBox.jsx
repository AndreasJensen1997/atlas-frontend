// ===== IMPORTS =====
import { useState } from "react";
import { Link } from "react-router-dom";
import SearchInput from "../searchInput/SearchInput.jsx";
import styles from "./SearchBox.module.css";

function SearchBox({ items }) {

  // ===== STATE =====
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  // ===== DERIVED VALUES =====
  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? items.filter((item) => item.title.toLowerCase().includes(trimmed))
    : [];
  const shown = results.slice(0, 8);

  // ===== RENDER =====
  return (
    <div className={styles.root}>
      <SearchInput
        value={query}
        onChange={(text) => { setQuery(text); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
      />

      {/* ===== RESULTS ===== */}
      {open && trimmed && (
        <div className={styles.popup}>
          <p className={styles.label}>
            {results.length === 0
              ? "NO RESULTS"
              : `${results.length} ${results.length === 1 ? "RESULT" : "RESULTS"}`}
          </p>

          {shown.length > 0 && (
            <ul className={styles.list}>
              {shown.map((item) => (
                <li key={`${item.type}-${item.id}`}>
                  <Link to={`/detail/${item.type}/${item.id}`} className={styles.result}>
                    <span className={styles.resultTitle}>{item.title}</span>
                    <span className={styles.resultType}>{item.typeLabel}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBox;
