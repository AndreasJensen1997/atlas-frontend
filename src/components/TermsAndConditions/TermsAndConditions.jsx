import "./TermsAndConditions.css";
import { useRef } from "react";

// A box with text you can scroll.
//   label    = the words the user clicks on to open it
//   title    = heading inside the box
//   children = the text itself (put whatever JSX you like inside)
function TermsAndConditions({ label, title, children }) {
    const dialogRef = useRef(null);

    return (
        <>
            <button type="button" className="terms-trigger" onClick={() => dialogRef.current.showModal()}>
                {label}
            </button>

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