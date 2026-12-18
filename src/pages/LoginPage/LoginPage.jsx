// ===== IMPORTS =====
import LoginLogoBox from "../../components/loginLogoBox/LoginLogoBox.jsx";
import LoginForm from "../../components/loginForm/LoginForm.jsx";
import PageTransition from "../../components/PageTransition/PageTransition.jsx";
import "./LoginPage.css";

function LoginPage(props) {

    // ===== RENDER =====
    return (
        <PageTransition>
            <div className="login-grid">

                {/* ===== LOGO ===== */}
                <div className="login-logo-card">
                    <LoginLogoBox {...props} />
                </div>

                {/* ===== FORM ===== */}
                <div className="login-form-area">
                    <LoginForm />
                </div>

            </div>
        </PageTransition>
    );
}

export default LoginPage;
