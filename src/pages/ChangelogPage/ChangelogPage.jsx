// ===== IMPORTS =====
import "./ChangelogPage.css";
import PageTransition from "../../components/PageTransition/PageTransition.jsx";
import ReturnButton from "../../components/returnButton/ReturnButton.jsx";
import { CHANGELOG } from "../../utils/ChangeLog.js";

// ===== CONSTANTS =====
const TYPE_LABELS = { new: "New", improved: "Improved", fixed: "Fixed" };

// "2026-12-27" -> "27 December 2026"
function formatDate(isoDate) {
    return new Date(isoDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

function ChangelogPage() {

    // ===== RENDER =====
    return (
        <PageTransition>
            <main className="changelog-page">

                {/* ===== HEADER ===== */}
                <header className="changelog-header">
                    <ReturnButton to="/" extraClass="changelog-return-button" />

                    <p className="changelog-eyebrow">CHANGELOG</p>
                    <h1>What's new in Atlas</h1>
                    <p className="changelog-intro">
                        Latest version {CHANGELOG[0].version} · {formatDate(CHANGELOG[0].date)}
                    </p>
                </header>

                <div className="changelog-content">

                    {/* ===== TIMELINE ===== */}
                    <ol className="changelog-timeline">
                        {CHANGELOG.map((release, index) => (
                            <li
                                key={release.version}
                                className={`changelog-release ${index === 0 ? "changelog-release--latest" : ""}`}
                            >
                                <span className="changelog-dot" aria-hidden="true" />

                                <article className="changelog-card">
                                    <header className="changelog-card__header">
                                        <span className="changelog-version">v{release.version}</span>
                                        {index === 0 && <span className="changelog-latest">Latest</span>}
                                        <time className="changelog-date" dateTime={release.date}>
                                            {formatDate(release.date)}
                                        </time>
                                    </header>

                                    <h2 className="changelog-title">{release.title}</h2>

                                    <ul className="changelog-changes">
                                        {release.changes.map((change) => (
                                            <li key={change.text} className="changelog-change">
                                                <span className={`changelog-tag changelog-tag--${change.type}`}>
                                                    {TYPE_LABELS[change.type]}
                                                </span>
                                                <span className="changelog-change__text">{change.text}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </article>
                            </li>
                        ))}
                    </ol>
                </div>

            </main>
        </PageTransition>
    );
}

export default ChangelogPage;
