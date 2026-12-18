// ===== IMPORTS =====
import "./TermsAndConditions.css";
import { useRef } from "react";

// A dialog with text you can scroll.
// label: the words the user clicks to open it. children: the text itself.
function TermsAndConditions({ label, title, children }) {

    // ===== REFS =====
    const dialogRef = useRef(null);

    // ===== RENDER =====
    return (
        <>
            <button type="button" className="terms-trigger" onClick={() => dialogRef.current.showModal()}>
                {label}
            </button>

            {/* ===== DIALOG ===== */}
            <dialog ref={dialogRef} className="terms">
                <div className="terms-card">
                    <h1 className="terms-title">{title}</h1>

                    <div className="terms-scroll">{children}</div>

                    <div className="terms-footer">
                        <button type="button" className="terms-button" onClick={() => dialogRef.current.close()}>
                            I have read this
                        </button>
                    </div>
                </div>
            </dialog>
        </>
    );
}

export default TermsAndConditions;
