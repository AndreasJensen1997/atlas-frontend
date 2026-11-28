import "./LoginForm.css"
import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {login} from "../../api/Auth.js";
import {ApiError} from "../../api/Client.js";


function LoginForm() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault(); // ellers genindlæser browseren siden
        setError("");
        setLoading(true);

        try {
            const {token} = await login(email.trim(), password);
            localStorage.setItem("token", token);
            console.log(token)
            navigate("/home");
        } catch (err) {
            if (err instanceof ApiError) {
                setError(err.status === 401 ? "Wrong email or password" : err.message);
            } else {
                setError("Could not reach the server. Try again."); // fx hvis serveren er nede
            }
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-frame">

            <div className="login-frame__heading">
                <h1 className="login-frame__title">Welcome back</h1>
                <p className="login-frame__subtitle">Log in to continue your story</p>
            </div>

            <form className="login-frame__form" onSubmit={handleSubmit}>
                <div className="login-frame__field">
                    <label className="login-frame__label" htmlFor="email">EMAIL</label>
                    <input
                        id="email"
                        type="email"
                        className="login-frame__input"
                        placeholder="dig@eksempel.dk"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                    />
                </div>

                <div className="login-frame__field">
                    <label className="login-frame__label" htmlFor="password">PASSWORD</label>
                    <input
                        id="password"
                        type="password"
                        className="login-frame__input"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        required
                    />
                </div>
                <div className="login-frame__forgot-row">
                    <a className="login-frame__forgot-link">Forgot your password?</a>
                </div>

                {error && <p className="login-frame__error" role="alert">{error}</p>}

                <button type="submit" disabled={loading}
                        className="login-frame__button login-frame__button--primary">
                    {loading ? "Logging in…" : "Log in"}
                </button>

                <div className="login-frame__divider">
                    <span className="login-frame__divider-line"/>
                    <span className="login-frame__divider-text">or</span>
                    <span className="login-frame__divider-line"/>
                </div>

                <Link to="/register" type="button"
                      className="login-frame__button login-frame__button--secondary">Create new account
                </Link>
            </form>
        </div>
    );

}

export default LoginForm