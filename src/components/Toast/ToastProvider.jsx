// ===== IMPORTS =====
import "./Toast.css";
import { useRef, useState } from "react";
import { ToastContext } from "./useToast.js";
import { ICONS } from "./toastIcons.jsx";

// ===== CONSTANTS =====
const DANGER_ICONS = ["delete"];   // these icons make the toast red

function showTime(text) {
    return Math.min(7000, Math.max(2500, 1500 + text.length * 50));
}

function ToastProvider({ children }) {

    // ===== STATE =====
    const [message, setMessage] = useState("");
    const [icon, setIcon] = useState(null);
    const [visible, setVisible] = useState(false);
    const [duration, setDuration] = useState(2500);
    const [toastId, setToastId] = useState(0);   // a new number for every toast, so the timer bar starts over

    // ===== REFS =====
    const timerRef = useRef(null);

    // ===== HANDLERS =====
    // showToast("delete", "Chapter deleted")   an icon and a text
    // showToast("Saved")                        only a text
    function showToast(iconName, text) {
        if (text === undefined) {
            text = iconName;
            iconName = null;
        }
        const time = showTime(text);

        clearTimeout(timerRef.current); // a new toast restarts the countdown
        setMessage(text);
        setIcon(iconName);
        setDuration(time);
        setToastId((id) => id + 1);
        setVisible(true);
        timerRef.current = setTimeout(() => setVisible(false), time);
    }

    // ===== DERIVED VALUES =====
    const danger = DANGER_ICONS.includes(icon);

    // ===== RENDER =====
    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}

            {/* ===== TOAST ===== */}
            <div
                className={`toast ${visible ? "toast--visible" : ""} ${danger ? "toast--danger" : ""}`}
                role="status"
                aria-live="polite"
            >
                {icon && <span className="toast__icon" aria-hidden="true">{ICONS[icon]}</span>}
                <span className="toast__text">{message}</span>

                {/* The countdown: a line that shrinks until the toast goes away */}
                <span
                    key={toastId}
                    className="toast__timer"
                    style={{ animationDuration: `${duration}ms` }}
                    aria-hidden="true"
                />
            </div>
        </ToastContext.Provider>
    );
}

export default ToastProvider;
