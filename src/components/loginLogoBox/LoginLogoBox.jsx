// ===== IMPORTS =====
import "./LoginLogoBox.css";
import ThemeToggler from "../toggleSwitches/themeToggler/ThemeToggler.jsx";
import SoundToggler from "../toggleSwitches/soundToggler/SoundToggler.jsx";
import { Link } from "react-router-dom";

function LoginLogoBox(props) {

    // ===== RENDER =====
    return (
        <div className="login-text-box">

            {/* ===== BACK TO THE LANDING PAGE ===== */}
            <Link to="/" className="login-back-link">
                <span aria-hidden="true">←</span> Back
            </Link>

            {/* ===== THE COPPER CIRCLE AND THE NAME ===== */}
            <div className="login-logo-box-center">
                <div className="login-logo-box-circle" aria-hidden="true">
                    <span className="login-logo-box-ring" />
                    <span className="login-logo-box-ring login-logo-box-ring--late" />
                </div>
                <h1 className="login-box-title">Atlas</h1>
                <p className="login-logo-box-tagline">Your story, one place</p>
            </div>

            {/* ===== THEME AND SOUND ===== */}
            <div className="login-box-theme-box">
                <ThemeToggler {...props} />
                <SoundToggler {...props} />
            </div>

        </div>
    );
}

export default LoginLogoBox;