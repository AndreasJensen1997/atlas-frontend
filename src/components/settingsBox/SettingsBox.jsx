// ===== IMPORTS =====
import "./SettingsBox.css";

function SettingsBox({ title, description, icon, toggler, children }) {

    // ===== RENDER =====
    return (
        <div className="settings-box-container">

            {/* ===== HEADER ===== */}
            <div className="settings-box-top">
                <div className="settings-box-header">
                    <div className="settings-box-icon">{icon}</div>
                    <h1 className="settings-box-title">{title}</h1>
                </div>
                <div className="settings-box-buttons">
                    {toggler}
                </div>
            </div>
            <p className="settings-box-description">{description}</p>

            <hr className="settings-box-divider" />

            {/* ===== CONTENT ===== */}
            {children}

        </div>
    );
}

export default SettingsBox;
