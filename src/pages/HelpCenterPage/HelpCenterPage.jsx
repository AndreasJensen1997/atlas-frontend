// ===== IMPORTS =====
import "../PrivacyPolicyPage/PrivacyPolicyPage.css"; // the header looks like the privacy page's header
import "./HelpCenterPage.css";
import { useState } from "react";
import { Link } from "react-router-dom";
import PageTransition from "../../components/PageTransition/PageTransition.jsx";
import ReturnButton from "../../components/returnButton/ReturnButton.jsx";

// ===== CONSTANTS =====
// One card per topic. `words` are extra words the search also looks at.
const TOPICS = [
    {
        title: "Getting started",
        text: "Create your account and take a short tour of how Atlas is built.",
        to: "/register",
        words: "sign up account register tour begin new",
    },
    {
        title: "How Atlas works",
        text: "Chapters, stories, memories, artifacts and the links between them.",
        to: "/how-it-works",
        words: "chapter story memory artifact people places mentions link",
    },
    {
        title: "Your account",
        text: "Change your name, email or picture, or log out.",
        to: "/profile",
        words: "profile password email name picture log out delete",
    },
    {
        title: "Privacy and your data",
        text: "What Atlas stores, who can see your pages, and what you can delete.",
        to: "/privacy",
        words: "private public visibility cookies data safe",
    },
    {
        title: "Common questions",
        text: "Quick answers to the things people ask the most.",
        to: "/faq",
        words: "faq question answer",
    },
    {
        title: "Something not working?",
        text: "Tell us what happened, and we will take a look.",
        to: "/feedback",
        words: "problem bug error broken report feedback idea",
    },
];

function HelpCenterPage() {

    // ===== STATE =====
    const [query, setQuery] = useState("");

    // ===== DERIVED VALUES =====
    const search = query.trim().toLowerCase();
    const visibleTopics = TOPICS.filter((topic) =>
        `${topic.title} ${topic.text} ${topic.words}`.toLowerCase().includes(search)
    );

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
                    <h1>Help center</h1>
                    <p className="privacy-intro">
                        Find your way around Atlas. Search for a topic, or pick one below.
                    </p>

                    {/* ===== SEARCH ===== */}
                    <div className="help-search">
                        <label htmlFor="help-search" className="help-search__label">Search the help center</label>
                        <input
                            id="help-search"
                            type="search"
                            className="help-search__input"
                            placeholder="Search, for example: password"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>
                </header>

                {/* ===== TOPICS ===== */}
                <div className="help-content">
                    {visibleTopics.length > 0 ? (
                        <ul className="help-grid">
                            {visibleTopics.map((topic) => (
                                <li key={topic.title}>
                                    <Link to={topic.to} className="help-card">
                                        <h2 className="help-card__title">{topic.title}</h2>
                                        <p className="help-card__text">{topic.text}</p>
                                        <span className="help-card__arrow" aria-hidden="true">→</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="help-empty" role="status">
                            Nothing matches "{query}". <Link to="/contact">Contact us</Link> and we will help you.
                        </p>
                    )}

                    {/* ===== STILL STUCK ===== */}
                    <section className="help-contact">
                        <h2>Still stuck?</h2>
                        <p>Write to us, and you will hear from us within a couple of days.</p>
                        <Link to="/contact" className="privacy-contact-button help-contact__button">Contact us</Link>
                    </section>
                </div>

            </main>
        </PageTransition>
    );
}

export default HelpCenterPage;
