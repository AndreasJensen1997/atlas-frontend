// ===== IMPORTS =====
import { useEffect, useRef } from "react";

function OnboardingStep({ title, description, children, actions, tutorialProgress, variant = "" }) {

    // ===== REFS =====
    const headingRef = useRef(null);

    // ===== EFFECTS =====

    // Move focus to the title, so a screen reader starts reading the new step
    useEffect(() => {
        headingRef.current?.focus({ preventScroll: true });
    }, []);

    // ===== RENDER =====
    return (
        <section className={`ob-step ${variant ? `ob-step--${variant}` : ""}`}>
            {tutorialProgress === 1 && (
                <div className="ob-badge" aria-hidden="true">
                    <span className="ob-ring" />
                    <span className="ob-ring ob-ring--late" />
                </div>
            )}
            <h1 className="ob-title" ref={headingRef} tabIndex={-1}>{title}</h1>
            {description && <p className="ob-description">{description}</p>}

            {children}

            <div className="ob-actions">{actions}</div>
        </section>
    );
}

export default OnboardingStep;
