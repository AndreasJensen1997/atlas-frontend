// The dots at the top. They only show where you are, they cannot be clicked.
function ProgressTracker({ current, total, labels }) {

    // ===== RENDER =====
    return (
        <nav className="ob-tracker" aria-label="Tutorial progress">
            <ol className="ob-tracker__list">
                {Array.from({ length: total }).map((_, i) => {
                    const step = i + 1;
                    const state = step < current ? "done" : step === current ? "current" : "todo";

                    return (
                        <li key={step} className={`ob-tracker__item ob-tracker__item--${state}`}>
                            {/* The line leading into this dot, filled once the dot is reached */}
                            {step > 1 && <span className={`ob-tracker__line ${step <= current ? "ob-tracker__line--filled" : ""}`} />}
                            <span
                                className="ob-tracker__dot"
                                aria-current={step === current ? "step" : undefined}
                                aria-label={`Step ${step} of ${total}: ${labels[i]}`}
                            />
                        </li>
                    );
                })}
            </ol>
            <p className="ob-tracker__label">Step {Math.min(current, total)} of {total}</p>
        </nav>
    );
}

export default ProgressTracker;