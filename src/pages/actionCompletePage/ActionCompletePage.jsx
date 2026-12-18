// ===== IMPORTS =====
import "./ActionCompletePage.css";
import { useCallback, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import LoadProcessBar from "../../components/progressBars/LoadProgressBar/LoadProcessBar";
import PageTransition from "../../components/PageTransition/PageTransition";

// ===== CONSTANTS =====
const DURATION = 3000;

// pathLength="1" lets the CSS draw each line from start to end
const ICONS = {
    success: <path pathLength="1" d="M14 25.5 L21.5 33 L34.5 16.5" />,
    delete: (
        <>
            <path pathLength="1" d="M12 15 H36" />
            <path pathLength="1" d="M19 15 V11.5 H29 V15" />
            <path pathLength="1" d="M15.5 15 L17.5 36 H30.5 L32.5 15" />
            <path pathLength="1" d="M21.5 21 V30 M26.5 21 V30" />
        </>
    ),
};

function ActionCompletePage() {

    // ===== HOOKS =====
    const navigate = useNavigate();
    const { state } = useLocation();

    // ===== DERIVED VALUES =====

    // Fallbacks, in case someone opens /action-complete directly
    const message = state?.message ?? "Done";
    const subtitle = state?.subtitle ?? "Taking you back…";
    const variant = state?.variant === "delete" ? "delete" : "success";
    const navigateTo = state?.navigateTo ?? "/home";

    // ===== HANDLERS =====
    const continueNow = useCallback(() => {
        navigate(navigateTo, { replace: true });
    }, [navigate, navigateTo]);

    // ===== EFFECTS =====
    useEffect(() => {
        const timer = setTimeout(continueNow, DURATION);
        return () => clearTimeout(timer);
    }, [continueNow]);

    // ===== RENDER =====
    return (
        <PageTransition>
            <main className="action-complete-grid">
                {/* role="status": a screen reader reads the message out by itself */}
                <div className={`action-complete-container action-complete--${variant}`} role="status" aria-live="polite">

                    <div className="action-complete-badge">
                        <span className="action-complete-ring" aria-hidden="true" />
                        <span className="action-complete-ring action-complete-ring--late" aria-hidden="true" />
                        <svg className="action-complete-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                            {ICONS[variant]}
                        </svg>
                    </div>

                    <h1 className="action-complete-title">{message}</h1>
                    <p className="action-complete-subtitle">{subtitle}</p>

                    <LoadProcessBar duration={DURATION} />

                    <button type="button" className="action-complete-skip" onClick={continueNow}>
                        Continue now
                    </button>
                </div>
            </main>
        </PageTransition>
    );
}

export default ActionCompletePage;
