// ===== IMPORTS =====
import styles from "./SearchInput.module.css";

function SearchInput({ value, onChange, placeholder = "Search...", ...rest }) {

    // ===== RENDER =====
    return (
        <label className={styles.root}>
            <svg className={styles.icon} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                    d="M7.00016 12.6666C10.1298 12.6666 12.6668 10.1296 12.6668 6.99998C12.6668 3.87031 10.1298 1.33331 7.00016 1.33331C3.8705 1.33331 1.3335 3.87031 1.3335 6.99998C1.3335 10.1296 3.8705 12.6666 7.00016 12.6666Z"
                    stroke="#AA9A87"
                    strokeWidth="2"
                    strokeLinejoin="round"
                />
                <path
                    d="M8.88559 4.781C8.63818 4.53309 8.34424 4.33647 8.02064 4.20245C7.69705 4.06842 7.35017 3.99963 6.99992 4C6.64967 3.99963 6.3028 4.06842 5.9792 4.20245C5.65561 4.33647 5.36167 4.53309 5.11426 4.781M11.0739 11.074L13.9023 13.9023"
                    stroke="#AA9A87"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
            <input
                className={styles.input}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                {...rest}
            />
        </label>
    );
}

export default SearchInput;
