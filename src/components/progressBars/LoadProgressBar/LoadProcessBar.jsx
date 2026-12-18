// ===== IMPORTS =====
import "./LoadProcessBar.css";

// duration is in milliseconds. Send the same number to the page's redirect timer, so both finish together.
function LoadProcessBar({ duration = 3000 }) {

    // ===== RENDER =====
    return (
        <div
            className="line-progress"
            style={{ "--duration": `${duration}ms` }}
            aria-hidden="true"
        >
            <div className="line-progress__line" />
        </div>
    );
}

export default LoadProcessBar;
