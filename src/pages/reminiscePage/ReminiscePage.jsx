// ===== IMPORTS =====
import PageTransition from "../../components/PageTransition/PageTransition";
import "./ReminiscePage.css";

// A static design: the content is example data until the page is connected to the API
function ReminiscePage() {

    // ===== RENDER =====
    return (
        <PageTransition>

            <div className="reminisce-page-grid">
                {/* ===== HEADER ===== */}
                <div className="reminisce-header">
                    <h1 className="reminisce-title">Reminisce</h1>
                    <p className="reminisce-introduction">
                        Travel back to a random story, memory or artifact. Who knows, maybe you’ve forgotten some
                    </p>
                </div>

                {/* ===== FEATURED CARD ===== */}
                <article className="reminisce-stage">
                    <div className="reminisce-stage-art" aria-hidden="true">
                        <span className="reminisce-stage-badge">Memory</span>
                        <span className="reminisce-stage-glyph">“</span>
                    </div>

                    <div className="reminisce-stage-body">
                        <p className="reminisce-stage-eyebrow">14 March 2019 · 6 years ago</p>
                        <h2 className="reminisce-stage-title">The summer we drove to the coast</h2>
                        <p className="reminisce-stage-excerpt">
                            We left before sunrise with a thermos of coffee and no real plan. By noon the
                            windows were down, the playlist had looped twice, and nobody wanted to be anywhere
                            else. I remember the smell of salt before I could see the water…
                        </p>

                        <ul className="reminisce-stage-meta">
                            <li className="reminisce-meta-pill">Chapter: University years</li>
                            <li className="reminisce-meta-pill">With Emma, Jonas</li>
                            <li className="reminisce-meta-pill">Skagen, Denmark</li>
                        </ul>

                        <div className="reminisce-stage-actions">
                            <button type="button" className="reminisce-button reminisce-button--primary">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                     strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M16 3h5v5"/>
                                    <path d="M4 20 21 3"/>
                                    <path d="M21 16v5h-5"/>
                                    <path d="m15 15 6 6"/>
                                    <path d="M4 4l5 5"/>
                                </svg>
                                Surprise me again
                            </button>
                            <button type="button" className="reminisce-button reminisce-button--secondary">
                                Open memory
                            </button>
                        </div>
                    </div>
                </article>

                {/* ===== SIDE: FILTER + ON THIS DAY ===== */}
                <aside className="reminisce-side">

                    <section className="reminisce-card">
                        <h3 className="reminisce-card-label">WHAT SHOULD WE DIG UP?</h3>
                        <div className="reminisce-chips">
                            <button type="button" className="reminisce-chip reminisce-chip--active" aria-pressed="true">Everything</button>
                            <button type="button" className="reminisce-chip" aria-pressed="false">Stories</button>
                            <button type="button" className="reminisce-chip" aria-pressed="false">Memories</button>
                            <button type="button" className="reminisce-chip" aria-pressed="false">Artifacts</button>
                        </div>
                        <p className="reminisce-card-hint">Tip: pick “Forgotten” to skip things you opened recently.</p>
                    </section>

                    <section className="reminisce-card">
                        <h3 className="reminisce-card-label">ON THIS DAY</h3>
                        <ul className="reminisce-day-list">
                            <li className="reminisce-day-item">
                                <span className="reminisce-day-year">2023</span>
                                <span className="reminisce-day-text">First day at the new apartment</span>
                            </li>
                            <li className="reminisce-day-item">
                                <span className="reminisce-day-year">2021</span>
                                <span className="reminisce-day-text">Grandma’s birthday dinner</span>
                            </li>
                            <li className="reminisce-day-item">
                                <span className="reminisce-day-year">2018</span>
                                <span className="reminisce-day-text">Concert in Aarhus</span>
                            </li>
                        </ul>
                    </section>

                </aside>

                {/* ===== STATS ===== */}
                <section className="reminisce-stats" aria-label="Your reminiscing in numbers">
                    <div className="reminisce-stat">
                        <span className="reminisce-stat-number">12</span>
                        <span className="reminisce-stat-label">Revisited this month</span>
                    </div>
                    <div className="reminisce-stat">
                        <span className="reminisce-stat-number">38</span>
                        <span className="reminisce-stat-label">Forgotten gems waiting</span>
                    </div>
                    <div className="reminisce-stat">
                        <span className="reminisce-stat-number">5<small>days</small></span>
                        <span className="reminisce-stat-label">Reminiscing streak</span>
                    </div>
                </section>

                {/* ===== RECENTLY REVISITED ===== */}
                <section className="reminisce-recent">
                    <h3 className="reminisce-section-title">Recently revisited</h3>
                    <div className="reminisce-recent-row">
                        <a className="reminisce-mini" href="#">
                            <span className="reminisce-mini-type">Story</span>
                            <span className="reminisce-mini-title">Moving to Copenhagen</span>
                            <span className="reminisce-mini-date">Yesterday</span>
                        </a>
                        <a className="reminisce-mini" href="#">
                            <span className="reminisce-mini-type">Artifact</span>
                            <span className="reminisce-mini-title">Dad’s old watch</span>
                            <span className="reminisce-mini-date">3 days ago</span>
                        </a>
                        <a className="reminisce-mini" href="#">
                            <span className="reminisce-mini-type">Memory</span>
                            <span className="reminisce-mini-title">Christmas Eve 2016</span>
                            <span className="reminisce-mini-date">Last week</span>
                        </a>
                        <a className="reminisce-mini" href="#">
                            <span className="reminisce-mini-type">Memory</span>
                            <span className="reminisce-mini-title">The long walk home</span>
                            <span className="reminisce-mini-date">2 weeks ago</span>
                        </a>
                    </div>
                </section>
            </div>
        </PageTransition>
    );
}

export default ReminiscePage;
