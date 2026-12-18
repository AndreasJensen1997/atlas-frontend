// ===== IMPORTS =====
import "./RegisterForm.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register, login } from "../../api/Auth.js";
import { ApiError } from "../../api/Client.js";
import TermsAndConditions from "../TermsAndConditions/TermsAndConditions.jsx";
import TermsText from "../TermsAndConditions/TermsText.jsx";

function RegisterForm() {

    // ===== HOOKS =====
    const navigate = useNavigate();

    // ===== STATE =====
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [passwordCheck, setPasswordCheck] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // ===== HANDLERS =====
    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            await register(name.trim(), email.trim(), password, passwordCheck);
            const { token } = await login(email.trim(), password);
            localStorage.setItem("token", token);
            navigate("/onboarding");
        } catch (err) {
            if (err instanceof ApiError) {
                setError(err.status === 409 ? "That email is already in use" : err.message);
            } else {
                setError("Could not reach the server. Try again.");
            }
        } finally {
            setLoading(false);
        }
    }

    // ===== RENDER =====
    return (
        <div className="register-frame">

            {/* ===== HEADING ===== */}
            <div className="register-frame__heading">
                <h1 className="register-frame__title">Create your account</h1>
                <p className="register-frame__subtitle">Start documenting your story</p>
            </div>

            {/* ===== FORM ===== */}
            <form className="register-frame__form" onSubmit={handleSubmit}>

                {/* ----- FIELDS ----- */}
                <div className="register-frame-form-inputs">
                    <div className="register-frame__field">
                        <label className="register-frame__label" htmlFor="name">NAME</label>
                        <input
                            id="name"
                            type="text"
                            className="register-frame__input"
                            placeholder="Jens Jensen"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            autoComplete="name"
                            required
                        />
                    </div>

                    <div className="register-frame__field">
                        <label className="register-frame__label" htmlFor="email">EMAIL</label>
                        <input
                            id="email"
                            type="email"
                            className="register-frame__input"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="register-frame__field">
                        <label className="register-frame__label" htmlFor="password">PASSWORD</label>
                        <input
                            id="password"
                            type="password"
                            className="register-frame__input"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="new-password"
                            required
                        />
                    </div>

                    <div className="register-frame__field">
                        <label className="register-frame__label" htmlFor="confirm-password">CONFIRM PASSWORD</label>
                        <input
                            id="confirm-password"
                            type="password"
                            className="register-frame__input"
                            placeholder="••••••••"
                            value={passwordCheck}
                            onChange={(e) => setPasswordCheck(e.target.value)}
                            required
                        />
                    </div>
                </div>

                {/* ----- TERMS ----- */}
                <div className="register-frame__terms">
                    <input type="checkbox" id="accept" className="register-frame__terms-checkbox"
                        aria-label="Accept the terms and conditions" required />
                    <p>
                        I accept the{" "}
                        <TermsAndConditions label="Terms and Conditions" title="Terms and Conditions">
                            <TermsText />
                        </TermsAndConditions>
                    </p>
                </div>

                {error && <p className="register-frame__error" role="alert">{error}</p>}

                <button type="submit" disabled={loading} className="register-frame__button register-frame__button--primary">
                    {loading ? "Registering…" : "Register"}
                </button>

                {/* ===== LOG IN INSTEAD ===== */}
                <div className="register-frame__divider">
                    <span className="register-frame__divider-line" />
                    <span className="register-frame__divider-text">or</span>
                    <span className="register-frame__divider-line" />
                </div>

                <Link to="/login" className="register-frame__button register-frame__button--secondary">
                    I already have an account
                </Link>
            </form>
        </div>
    );
}

export default RegisterForm;
