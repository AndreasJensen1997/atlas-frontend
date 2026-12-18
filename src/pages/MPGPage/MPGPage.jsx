// ===== IMPORTS =====
import "./MPGPage.css";
import PageTransition from "../../components/PageTransition/PageTransition.jsx";
import { PROMPT_TYPES, INSTRUCTIONS } from "../../utils/promptTypes.js";
import { useState } from "react";
import { create } from "../../api/resources.js";
import { ApiError } from "../../api/Client.js";

// TODO:
// - errors: 502-504 means the AI service is down
// - recent: the last few prompts (a list in state, or GET /gemini-prompts for the saved ones)
// - "Save this prompt": save it (POST /gemini-prompts) and/or take it to the create page

// ===== CONSTANTS =====

// Static examples until the recent prompts come from the API
const RECENT = [
    "A smell that instantly takes you back",
    "The first time you felt truly proud",
    "An object you can't bring yourself to throw away",
];

function MPGPage() {

    // ===== STATE =====
    const [selected, setSelected] = useState("all");
    const [promptText, setPromptText] = useState("Click new prompt to generate a sentence for the prompt type");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // ===== HANDLERS =====
    async function handleSubmit() {
        setError("");
        setLoading(true);

        try {
            const result = await create("/gemini-prompts/generate", { prompt: INSTRUCTIONS[selected] });
            setPromptText(result.promptText);
        } catch (err) {
            if (err instanceof ApiError) {
                setError(err.status === 429 ? "Too many requests" : err.message);
            } else {
                setError("Could not reach the server. Try again.");
            }
        } finally {
            setLoading(false);
        }
    }

    // ===== RENDER =====
    return (
        <PageTransition>
            <div className="mpg-page">

                {/* ===== HEADER ===== */}
                <div className="mpg-header">
                    <h1 className="mpg-title">Memory prompt generator</h1>
                    <p className="mpg-introduction">
                        Feeling stuck? Generate a prompt to spark your next page.
                    </p>
                </div>

                {/* ===== WHAT KIND OF PROMPT ===== */}
                <div className="mpg-types">
                    <p className="mpg-types-label" id="mpg-types-label">PROMPT TYPE</p>
                    <div className="mpg-chips" role="group" aria-labelledby="mpg-types-label">
                        {PROMPT_TYPES.map((type) => (
                            <button
                                key={type.key}
                                type="button"
                                onClick={() => setSelected(type.key)}
                                className={`mpg-chip ${type.key === selected ? "mpg-chip--active" : ""}`}
                                aria-pressed={type.key === selected}
                            >
                                {type.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* ===== THE PROMPT ===== */}
                <section className="mpg-card" aria-live="polite">
                    <div className="mpg-card-top">
                        <span className="mpg-badge">{selected}</span>
                        <span className="mpg-meta">Generated just now</span>
                    </div>

                    <p className="mpg-prompt">{promptText}</p>

                    {error && <p className="mpg-error" role="alert">{error}</p>}

                    <div className="mpg-divider" />

                    <div className="mpg-card-actions">
                        <button onClick={handleSubmit} type="button" className="mpg-button mpg-button--secondary" disabled={loading}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <path
                                    d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM7.5 18c-.83 0-1.5-.67-1.5-1.5S6.67 15 7.5 15s1.5.67 1.5 1.5S8.33 18 7.5 18zm0-9C6.67 9 6 8.33 6 7.5S6.67 6 7.5 6 9 6.67 9 7.5 8.33 9 7.5 9zm4.5 4.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM16.5 18c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm0-9c-.83 0-1.5-.67-1.5-1.5S15.67 6 16.5 6s1.5.67 1.5 1.5S17.33 9 16.5 9z"
                                    fill="currentColor"
                                />
                            </svg>
                            {loading ? "Generating…" : "New prompt"}
                        </button>
                        <button type="button" className="mpg-button mpg-button--primary">
                            Save this prompt →
                        </button>
                    </div>
                </section>

                {/* ===== RECENT ===== */}
                {RECENT.length > 0 && (
                    <div className="mpg-recent">
                        <p className="mpg-recent-label">Recently generated:</p>
                        <div className="mpg-recent-list">
                            {RECENT.map((text) => (
                                <span key={text} className="mpg-recent-chip">{text}</span>
                            ))}
                        </div>
                    </div>
                )}

            </div>
        </PageTransition>
    );
}

export default MPGPage;
