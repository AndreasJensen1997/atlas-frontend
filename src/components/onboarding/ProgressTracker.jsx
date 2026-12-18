// The dots at the top. Click a dot to go back to a step you have already seen.
// furthest: the furthest step reached, so you cannot jump ahead. labels: each step's name, for screen readers.
function ProgressTracker({ current, furthest, total, labels, onSelect }) {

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
                            <button
                                type="button"
                                className="ob-tracker__dot"
                                disabled={step > furthest || step === current}
                                aria-current={step === current ? "step" : undefined}
                                aria-label={`Step ${step} of ${total}: ${labels[i]}`}
                                onClick={() => onSelect(step)}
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
