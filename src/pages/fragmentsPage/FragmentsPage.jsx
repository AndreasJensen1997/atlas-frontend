// ===== IMPORTS =====
import PageTransition from "../../components/PageTransition/PageTransition";
import "./FragmentsPage.css";

// A static design: the content is example data until the page is connected to the API
function FragmentsPage() {

    // ===== RENDER =====
    return (
        <PageTransition>

            <div className="fragments-page-grid">
                {/* ===== HEADER ===== */}
                <div className="fragments-header">
                    <h1 className="fragments-title">Fragments</h1>
                    <p className="fragments-introduction">
                        Small thoughts, loose ideas and half-remembered lines. Catch them now, make sense of them later
                    </p>
                </div>

                {/* ===== COMPOSER ===== */}
                <section className="fragments-composer" aria-label="New fragment">

                    <div className="fragments-composer-top">
                        <span className="fragments-composer-label">NEW FRAGMENT</span>
                        <span className="fragments-composer-date">Saturday, 6 December</span>
                    </div>

                    <div className="fragments-types" role="group" aria-label="Fragment type">
                        <button type="button" className="fragments-type fragments-type--thought fragments-type--active" aria-pressed="true">
                            <span className="fragments-type-dot"/>Thought
                        </button>
                        <button type="button" className="fragments-type fragments-type--idea" aria-pressed="false">
                            <span className="fragments-type-dot"/>Idea
                        </button>
                        <button type="button" className="fragments-type fragments-type--quote" aria-pressed="false">
                            <span className="fragments-type-dot"/>Quote
                        </button>
                        <button type="button" className="fragments-type fragments-type--todo" aria-pressed="false">
                            <span className="fragments-type-dot"/>To-do
                        </button>
                        <button type="button" className="fragments-type fragments-type--dream" aria-pressed="false">
                            <span className="fragments-type-dot"/>Dream
                        </button>
                    </div>

                    <textarea
                        className="fragments-input"
                        placeholder="What’s on your mind? Write it down before it drifts away…"
                        rows="8"
                    />

                    <div className="fragments-composer-bottom">
                        <span className="fragments-counter">0 / 2000</span>
                        <div className="fragments-composer-actions">
                            <button type="button" className="fragments-button fragments-button--secondary">Clear</button>
                            <button type="button" className="fragments-button fragments-button--primary">
                                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                     strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M12 5v14"/>
                                    <path d="M5 12h14"/>
                                </svg>
                                Save fragment
                            </button>
                        </div>
                    </div>
                </section>

                {/* ===== RECENT ===== */}
                <aside className="fragments-recents">
                    <div className="fragments-section-head">
                        <h3 className="fragments-section-title">Recent</h3>
                        <a className="fragments-link" href="#">See all</a>
                    </div>

                    <ol className="fragments-timeline">
                        <li className="fragments-timeline-item fragments-timeline-item--idea">
                            <span className="fragments-timeline-time">Today · 14:20</span>
                            <p className="fragments-timeline-text">An app that turns old voice memos into a timeline.</p>
                            <a className="fragments-open" href="#">Open →</a>
                        </li>
                        <li className="fragments-timeline-item fragments-timeline-item--quote">
                            <span className="fragments-timeline-time">Today · 09:05</span>
                            <p className="fragments-timeline-text">“We are what we repeatedly do.”</p>
                            <a className="fragments-open" href="#">Open →</a>
                        </li>
                        <li className="fragments-timeline-item fragments-timeline-item--todo">
                            <span className="fragments-timeline-time">Yesterday</span>
                            <p className="fragments-timeline-text">Call grandma about the old photo albums.</p>
                            <a className="fragments-open" href="#">Open →</a>
                        </li>
                        <li className="fragments-timeline-item fragments-timeline-item--dream">
                            <span className="fragments-timeline-time">2 days ago</span>
                            <p className="fragments-timeline-text">Dreamt about the house by the lake again.</p>
                            <a className="fragments-open" href="#">Open →</a>
                        </li>
                    </ol>
                </aside>

                {/* ===== ALL FRAGMENTS ===== */}
                <section className="fragments-all">

                    <div className="fragments-all-head">
                        <h3 className="fragments-section-title">All fragments</h3>

                        <div className="fragments-search">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                 strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <circle cx="11" cy="11" r="7"/>
                                <path d="m20 20-3.5-3.5"/>
                            </svg>
                            <input className="fragments-search-input" type="text" placeholder="Search fragments"/>
                        </div>
                    </div>

                    <div className="fragments-filters" role="group" aria-label="Filter by type">
                        <button type="button" className="fragments-filter fragments-filter--active" aria-pressed="true">All <span>24</span></button>
                        <button type="button" className="fragments-filter" aria-pressed="false">Thoughts <span>8</span></button>
                        <button type="button" className="fragments-filter" aria-pressed="false">Ideas <span>6</span></button>
                        <button type="button" className="fragments-filter" aria-pressed="false">Quotes <span>4</span></button>
                        <button type="button" className="fragments-filter" aria-pressed="false">To-dos <span>4</span></button>
                        <button type="button" className="fragments-filter" aria-pressed="false">Dreams <span>2</span></button>
                    </div>

                    {/* Columns, so the cards can have different heights, like sticky notes */}
                    <div className="fragments-masonry">

                        <article className="fragments-note fragments-note--thought">
                            <span className="fragments-note-tag">Thought</span>
                            <p className="fragments-note-text">
                                It’s strange how a smell can bring back a whole afternoon from twenty years ago.
                                Maybe memory isn’t stored in images at all.
                            </p>
                            <div className="fragments-note-foot">
                                <span className="fragments-note-date">28 Nov</span>
                                <a className="fragments-open" href="#">Open →</a>
                            </div>
                        </article>

                        <article className="fragments-note fragments-note--idea">
                            <span className="fragments-note-tag">Idea</span>
                            <p className="fragments-note-text">Let people link a memory to a song.</p>
                            <div className="fragments-note-foot">
                                <span className="fragments-note-date">26 Nov</span>
                                <a className="fragments-open" href="#">Open →</a>
                            </div>
                        </article>

                        <article className="fragments-note fragments-note--quote">
                            <span className="fragments-note-tag">Quote</span>
                            <p className="fragments-note-text fragments-note-text--quote">
                                “The past is never dead. It’s not even past.”
                            </p>
                            <div className="fragments-note-foot">
                                <span className="fragments-note-date">24 Nov</span>
                                <a className="fragments-open" href="#">Open →</a>
                            </div>
                        </article>

                        <article className="fragments-note fragments-note--todo">
                            <span className="fragments-note-tag">To-do</span>
                            <p className="fragments-note-text">
                                Scan the box of photos in the attic. Label them by year, and ask mom who is who.
                            </p>
                            <div className="fragments-note-foot">
                                <span className="fragments-note-date">21 Nov</span>
                                <a className="fragments-open" href="#">Open →</a>
                            </div>
                        </article>

                        <article className="fragments-note fragments-note--dream">
                            <span className="fragments-note-tag">Dream</span>
                            <p className="fragments-note-text">
                                I was walking through my old school, but every door led to a different year of my life.
                                In the last room someone was waiting for me, and I woke up before I saw who.
                            </p>
                            <div className="fragments-note-foot">
                                <span className="fragments-note-date">19 Nov</span>
                                <a className="fragments-open" href="#">Open →</a>
                            </div>
                        </article>

                        <article className="fragments-note fragments-note--thought">
                            <span className="fragments-note-tag">Thought</span>
                            <p className="fragments-note-text">Rain on the window is the best background noise.</p>
                            <div className="fragments-note-foot">
                                <span className="fragments-note-date">15 Nov</span>
                                <a className="fragments-open" href="#">Open →</a>
                            </div>
                        </article>

                    </div>
                </section>
            </div>
        </PageTransition>
    );
}

export default FragmentsPage;
