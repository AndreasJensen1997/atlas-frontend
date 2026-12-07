import {useRef} from "react";
import "./PopUp.css";
import { Link } from "react-router-dom";


// text, title   what the dialog says
// children      what the user clicks to open it
// returnPath    (optional) Confirm simply goes to this page
// action        (optional) a function that runs when the user confirms
//               If it does something that takes time (like deleting), let IT do the navigating.
function PopUp({text, title, children, returnPath, action}) {
    const dialogRef = useRef(null);

    const openDialog = () => {
        dialogRef.current.showModal();
    };

    const closeDialog = () => {
        dialogRef.current.close();
    };

    // Close the dialog first, so an error message behind it can be seen, then run the action.
    const handleConfirm = () => {
        closeDialog();
        action?.();
    };

    return (
        <>
                <div onClick={openDialog}>
                    {children}
                </div>

                <dialog ref={dialogRef} className="pop-up">
                    <div className="pop-up-content">

                        <div className="pop-up-text">
                            <h1 className="pop-up-title">{title}</h1>
                            <p className="pop-up-subtitle">{text}</p>
                        </div>

                        <div className="pop-up-actions">
                            {returnPath ? (
                                <Link to={returnPath} className="pop-up-button pop-up-button-confirm" onClick={handleConfirm}>
                                    Confirm
                                </Link>
                            ) : (
                                <a className="pop-up-button pop-up-button-confirm" onClick={handleConfirm}>
                                    Confirm
                                </a>
                            )}
                            <a
                                className="pop-up-button pop-up-button-cancel"
                                onClick={closeDialog}
                            >
                                Cancel
                            </a>
                        </div>

                    </div>
                </dialog>
        </>
    );
}

export default PopUp;