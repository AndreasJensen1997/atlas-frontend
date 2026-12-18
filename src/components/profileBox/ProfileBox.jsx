// ===== IMPORTS =====
import "./ProfileBox.css";

// A box on the profile page.
// size: "hero" (full row) or "regular" (half a row)
// children: the content under the divider (forms, buttons …)
function ProfileBox({ title, description, icon, size = "regular", children }) {

    // ===== RENDER =====
    return (
        <div className={`profile-box-container profile-box-container-${size}`}>

            {/* ===== HEADER ===== */}
            <div className="profile-box-header">
                <div className="profile-box-icon">{icon}</div>
                <h2 className="profile-box-title">{title}</h2>
            </div>
            <p className="profile-box-description">{description}</p>

            <hr className="profile-box-divider" />

            {/* ===== CONTENT ===== */}
            {children && <div className="profile-box-content">{children}</div>}

        </div>
    );
}

export default ProfileBox;
