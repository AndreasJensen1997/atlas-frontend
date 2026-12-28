// ===== IMPORTS =====
import "../PrivacyPolicyPage/PrivacyPolicyPage.css"; // the header looks like the privacy page's header
import "./FeedbackPage.css";
import { useState } from "react";
import PageTransition from "../../components/PageTransition/PageTransition.jsx";
import ReturnButton from "../../components/returnButton/ReturnButton.jsx";

// ===== CONSTANTS =====
const KINDS = [
    { key: "idea", label: "An idea" },
    { key: "problem", label: "A problem" },
    { key: "praise", label: "Something I like" },
    { key: "other", label: "Something else" },
];

function FeedbackPage() {

    // ===== STATE =====
    const [kind, setKind] = useState("idea");
    const [message, setMessage] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [sent, setSent] = useState(false);

    // ===== HANDLERS =====
    function handleSubmit(event) {
        event.preventDefault();

        if (message.trim().length < 10) {
            setError("Please write a few words, at least 10 letters.");
            return;
        }

        // TODO: send to the backend when there is an endpoint for it
        setError("");
        setSent(true);
    }

    function handleAnother() {
        setMessage("");
        setEmail("");
        setKind("idea");
        setSent(false);
    }

    // ===== RENDER =====
    return (
        <PageTransition>
            <main className="privacy-page">

                {/* ===== RETURN BUTTON ===== */}
                <div>
                    <ReturnButton extraClass="privacy-return-button" />
                </div>

                {/* ===== HEADER ===== */}
                <header className="privacy-header">
                    <p className="privacy-eyebrow">SUPPORT</p>
                    <h1>Give feedback</h1>
                    <p className="privacy-intro">
                        Atlas gets better when you tell us what works and what does not.
                        Every message is read.
                    </p>
                </header>

                {/* ===== FORM ===== */}
                <div className="feedback-content">

                    {sent ? (
                        <div className="feedback-thanks" role="status">
                            <h2>Thank you!</h2>
                            <p>Your feedback is on its way to the Atlas team.</p>
                            <button type="button" className="privacy-contact-button" onClick={handleAnother}>
                                Send more feedback
                            </button>
                        </div>
                    ) : (
                        <form className="feedback-form" onSubmit={handleSubmit} noValidate>

                            {/* ----- WHAT KIND ----- */}
                            <fieldset className="feedback-field">
                                <legend className="feedback-label">What is it?</legend>
                                <div className="feedback-kinds" role="radiogroup">
                                    {KINDS.map((option) => (
                                        <button
                                            key={option.key}
                                            type="button"
                                            role="radio"
                                            aria-checked={kind === option.key}
                                            className={`feedback-kind ${kind === option.key ? "feedback-kind--on" : ""}`}
                                            onClick={() => setKind(option.key)}
                                        >
                                            {option.label}
                                        </button>
                                    ))}
                                </div>
                            </fieldset>

                            {/* ----- MESSAGE ----- */}
                            <div className="feedback-field">
                                <label className="feedback-label" htmlFor="feedback-message">Your message</label>
                                <textarea
                                    id="feedback-message"
                                    className="feedback-input"
                                    rows="7"
                                    placeholder="Tell us what is on your mind..."
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                />
                            </div>

                            {/* ----- EMAIL ----- */}
                            <div className="feedback-field">
                                <label className="feedback-label" htmlFor="feedback-email">
                                    Email <span className="feedback-optional">(optional, if you want an answer)</span>
                                </label>
                                <input
                                    id="feedback-email"
                                    type="email"
                                    className="feedback-input"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            {error && <p className="feedback-error" role="alert">{error}</p>}

                            <button type="submit" className="privacy-contact-button feedback-submit">
                                Send feedback
                            </button>
                        </form>
                    )}

                </div>
            </main>
        </PageTransition>
    );
}

export default FeedbackPage;
