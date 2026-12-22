// ===== IMPORTS =====
import { useRef } from "react";
import "./PopUp.css";
import { Link } from "react-router-dom";

// children:   what the user clicks to open the dialog
// returnPath: (optional) Confirm goes to this page
// action:     (optional) runs when the user confirms. If it takes time (like deleting), let it do the navigating.
function PopUp({ text, title, children, returnPath, action }) {

    // ===== REFS =====
    const dialogRef = useRef(null);

    // ===== HANDLERS =====
    function handleOpen() {
        dialogRef.current.showModal();
    }

    function handleClose() {
        dialogRef.current.close();
    }

    // Close first, so an error message behind the dialog can be seen
    function handleConfirm() {
        handleClose();
        action?.();
    }

    // ===== DERIVED VALUES =====
    // A longer title gets a smaller font, so it can stay on one line
    const titleSize = title.length > 32 ? "small" : title.length > 22 ? "medium" : "large";

    // ===== RENDER =====
    return (
        <>
            <div onClick={handleOpen}>
                {children}
            </div>

            <dialog ref={dialogRef} className="pop-up">
                <div className="pop-up-content">

                    {/* ===== TEXT ===== */}
                    <div className="pop-up-text">
                       <h1 className={`pop-up-title pop-up-title--${titleSize}`}>{title}</h1>
                        <p className="pop-up-subtitle">{text}</p>
                    </div>

                    {/* ===== ACTIONS ===== */}
                    <div className="pop-up-actions">
                        {returnPath ? (
                            <Link to={returnPath} className="pop-up-button pop-up-button-confirm" onClick={handleConfirm}>
                                Confirm
                            </Link>
                        ) : (
                            <button type="button" className="pop-up-button pop-up-button-confirm" onClick={handleConfirm}>
                                Confirm
                            </button>
                        )}
                        <button type="button" className="pop-up-button pop-up-button-cancel" onClick={handleClose}>
                            Cancel
                        </button>
                    </div>

                </div>
            </dialog>
        </>
    );
}

export default PopUp;
