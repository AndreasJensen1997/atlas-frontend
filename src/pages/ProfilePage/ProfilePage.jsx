// ===== IMPORTS =====
import { useState } from "react";
import "./ProfilePage.css";
import PageTransition from "../../components/PageTransition/PageTransition.jsx";
import ProfileBox from "../../components/profileBox/ProfileBox.jsx";
import PopUp from "../../components/popUp/PopUp.jsx";
import { Link } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch.js";
import { getCurrentUser } from "../../api/CurrentUser.js";



// ===== CONSTANTS =====

// ===== HELPERS =====
function logout() {
    localStorage.removeItem("token");
}

function ProfilePageBody({ initialUser }) {


    // ===== STATE =====
    // user is the saved user, draft is what the form holds right now
    const [user, setUser] = useState(initialUser);
    const [draft, setDraft] = useState({ name: initialUser.name, email: initialUser.email });
    const [saved, setSaved] = useState(false);

    // ===== DERIVED VALUES =====
    const trimmedName = draft.name.trim();
    const trimmedEmail = draft.email.trim();
    const isValid = trimmedName.length > 0 && trimmedEmail.includes("@");
    const isChanged = trimmedName !== user.name || trimmedEmail !== user.email;

    // ===== HANDLERS =====
    function handleChange(field, value) {
        setDraft((prev) => ({ ...prev, [field]: value }));
        setSaved(false);
    }

    function handleSave(event) {
        event.preventDefault();
        if (!isValid || !isChanged) return;
        // TODO: PUT /api/v1/users/{id} with { name, email }
        setUser((prev) => ({ ...prev, name: trimmedName, email: trimmedEmail.toLowerCase() }));
        setDraft({ name: trimmedName, email: trimmedEmail.toLowerCase() });
        setSaved(true);
    }

    function handleReset() {
        setDraft({ name: user.name, email: user.email });
        setSaved(false);
    }

    // ===== RENDER =====
    return (
        <PageTransition>
            <div className="profile-page-grid">

                {/* ===== HEADER ===== */}
                <div className="profile-header">
                    <h1 className="profile-title">Profile</h1>
                    <p className="profile-introduction">
                        Configure personal settings linked directly to your account
                    </p>
                </div>

                {/* ===== YOUR ACCOUNT ===== */}
                <ProfileBox
                    title="Your account"
                    description="The details linked to your Atlas account"
                    size="hero"
                    icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M8 9C8.53043 9 9.03914 9.21071 9.41421 9.58579C9.78929 9.96086 10 10.4696 10 11C10 11.5304 9.78929 12.0391 9.41421 12.4142C9.03914 12.7893 8.53043 13 8 13C7.46957 13 6.96086 12.7893 6.58579 12.4142C6.21071 12.0391 6 11.5304 6 11C6 10.4696 6.21071 9.96086 6.58579 9.58579C6.96086 9.21071 7.46957 9 8 9ZM12 17H4V16C4 14.67 6.67 14 8 14C9.33 14 12 14.67 12 16V17ZM20 8H14V10H20V8ZM20 12H14V14H20V12ZM20 16H14V18H20V16ZM22 4H14V6H22V20H2V6H10V4H2C1.46957 4 0.960859 4.21071 0.585786 4.58579C0.210714 4.96086 0 5.46957 0 6L0 20C0 20.5304 0.210714 21.0391 0.585786 21.4142C0.960859 21.7893 1.46957 22 2 22H22C22.5304 22 23.0391 21.7893 23.4142 21.4142C23.7893 21.0391 24 20.5304 24 20V6C24 5.46957 23.7893 4.96086 23.4142 4.58579C23.0391 4.21071 22.5304 4 22 4ZM13 6H11V2H13V6Z" fill="#AA9A87" />
                    </svg>}
                >
                    <div className="profile-identity">
                        <div className="profile-avatar" aria-hidden="true">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="profile-identity-text">
                            <p className="profile-identity-name">{user.name}</p>
                            <p className="profile-identity-email">{user.email}</p>
                        </div>
                        <span className="profile-tag">{user.role}</span>
                    </div>
                </ProfileBox>

                {/* ===== PERSONAL INFORMATION ===== */}
                <ProfileBox
                    title="Personal information"
                    description="Change the name and email you use on Atlas"
                    size="regular"
                    icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="#AA9A87" />
                    </svg>}
                >
                    <form className="profile-form" onSubmit={handleSave}>
                        <div className="profile-field">
                            <label className="profile-label" htmlFor="profile-name">NAME</label>
                            <input
                                id="profile-name"
                                type="text"
                                className="profile-input"
                                value={draft.name}
                                onChange={(e) => handleChange("name", e.target.value)}
                            />
                        </div>

                        <div className="profile-field">
                            <label className="profile-label" htmlFor="profile-email">EMAIL</label>
                            <input
                                id="profile-email"
                                type="email"
                                className="profile-input"
                                value={draft.email}
                                onChange={(e) => handleChange("email", e.target.value)}
                            />
                        </div>

                        <div className="profile-actions">
                            <button type="submit" className="profile-button profile-button--primary"
                                    disabled={!isValid || !isChanged}>
                                Save changes
                            </button>
                            <button type="button" className="profile-button profile-button--secondary"
                                    onClick={handleReset} disabled={!isChanged}>
                                Reset
                            </button>
                            {saved && <span className="profile-status" role="status">Changes saved</span>}
                        </div>
                    </form>
                </ProfileBox>

                {/* ===== PASSWORD ===== */}
                <ProfileBox
                    title="Password"
                    description="Change your password"
                    size="regular"
                    icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M18 8H17V6C17 3.24 14.76 1 12 1C9.24 1 7 3.24 7 6V8H6C4.9 8 4 8.9 4 10V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V10C20 8.9 19.1 8 18 8ZM12 17C10.9 17 10 16.1 10 15C10 13.9 10.9 13 12 13C13.1 13 14 13.9 14 15C14 16.1 13.1 17 12 17ZM15.1 8H8.9V6C8.9 4.29 10.29 2.9 12 2.9C13.71 2.9 15.1 4.29 15.1 6V8Z" fill="#AA9A87" />
                    </svg>}
                >
                    {/* The API cannot change passwords yet, so the fields are locked */}
                    <form className="profile-form" onSubmit={(e) => e.preventDefault()}>
                        <div className="profile-field">
                            <label className="profile-label" htmlFor="profile-current-password">CURRENT PASSWORD</label>
                            <input id="profile-current-password" type="password" className="profile-input"
                                   placeholder="••••••••" disabled />
                        </div>
                        <div className="profile-field">
                            <label className="profile-label" htmlFor="profile-new-password">NEW PASSWORD</label>
                            <input id="profile-new-password" type="password" className="profile-input"
                                   placeholder="••••••••" disabled />
                        </div>
                        <div className="profile-actions">
                            <button type="submit" className="profile-button profile-button--primary" disabled>
                                Update password
                            </button>
                        </div>
                    </form>
                </ProfileBox>

                {/* ===== SESSION ===== */}
                <ProfileBox
                    title="Session"
                    description="Sign out of Atlas on this device"
                    size="regular"
                    icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M17 7L15.59 8.41L18.17 11H8V13H18.17L15.59 15.58L17 17L22 12L17 7ZM4 5H12V3H4C2.9 3 2 3.9 2 5V19C2 20.1 2.9 21 4 21H12V19H4V5Z" fill="#AA9A87" />
                    </svg>}
                >
                    <div className="profile-actions">
                        <Link to="/login" onClick={logout} className="profile-button profile-button--secondary">
                            Log out
                        </Link>
                    </div>
                </ProfileBox>

                {/* ===== DANGER ZONE ===== */}
                <ProfileBox
                    title="Delete account"
                    description="Permanently remove your account and everything you have written"
                    size="regular"
                    icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path d="M1 21H23L12 2L1 21ZM13 18H11V16H13V18ZM13 14H11V10H13V14Z" fill="#AA9A87" />
                    </svg>}
                >
                    <div className="profile-actions">
                        <PopUp
                            title="Delete your account?"
                            text="This permanently deletes your account and all your pages. This action cannot be undone."
                        >
                            <button type="button" className="profile-button profile-button--danger">
                                Delete my account
                            </button>
                        </PopUp>
                    </div>
                </ProfileBox>

            </div>
        </PageTransition>
    );
}

// ===== PROFILE PAGE: LOADS THE USER =====
// Waits for the user, then shows the page. Split in two, so the form's useState can start from the user.
function ProfilePage() {

    // ===== DATA =====
    const { data: fetchedUser, loading, error } = useFetch(getCurrentUser, null);

    // ===== RENDER =====
    if (loading) return <p>Loading…</p>;
    if (error) return <p role="alert">{error}</p>;
    return <ProfilePageBody initialUser={fetchedUser} />;
}

export default ProfilePage;

