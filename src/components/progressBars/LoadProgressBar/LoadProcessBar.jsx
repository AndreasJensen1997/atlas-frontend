import "./LoadProcessBar.css";

// `duration` is in milliseconds. The page that uses the bar sends the same number
// to its redirect timer, so the bar and the redirect always finish together.
function LoadProcessBar({ duration = 3000 }) {
    return (
        <div
            className="line-progress"
            style={{ "--duration": `${duration}ms` }}
            aria-hidden="true"
        >
            <div className="line-progress__line"></div>
        </div>
    );
}

export default LoadProcessBar;
