// ===== IMPORTS =====
import RegisterForm from "../../components/registerForm/RegisterForm.jsx";
import LoginLogoBox from "../../components/loginLogoBox/LoginLogoBox.jsx";
import "../LoginPage/LoginPage.css"; // same layout as the login page

function RegisterPage(props) {

    // ===== RENDER =====
    return (
        <div className="login-grid">

            {/* ===== LOGO ===== */}
            <div className="login-logo-card">
                <LoginLogoBox {...props} />
            </div>

            {/* ===== FORM ===== */}
            <div className="login-form-area">
                <RegisterForm />
            </div>

        </div>
    );
}

export default RegisterPage;
