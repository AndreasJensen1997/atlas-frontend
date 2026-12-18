// ===== IMPORTS =====
import PageTransition from "../../components/PageTransition/PageTransition";
import "./TimeCapsulesPage.css";

// A static design: the content is example data until the page is connected to the API
function TimeCapsulesPage() {

    // ===== RENDER =====
    return (
        <PageTransition>

            <div className="capsules-page-grid">
                {/* ===== HEADER ===== */}
                <div className="capsules-header">
                    <h1 className="capsules-title">Time Capsules</h1>
                    <p className="capsules-introduction">
                        Write to your future self, seal it, and let time do the rest. The capsule stays locked until the day you chose
                    </p>
                </div>

                {/* ===== NEXT TO UNLOCK ===== */}
                <section className="capsules-next" aria-label="Next capsule to unlock">
                    <span className="capsules-label">NEXT TO UNLOCK</span>

                    {/* The ring is a conic-gradient. --progress sets how much of it is filled. */}
                    <div className="capsules-ring" style={{"--progress": "68%"}}>
                        <div className="capsules-ring-inner">
                            <span className="capsules-ring-number">14</span>
                            <span className="capsules-ring-unit">days left</span>
                        </div>
                    </div>

                    <h2 className="capsules-next-title">Letter to 30-year-old me</h2>
                    <p className="capsules-next-meta">Sealed 12 Mar 2025 · Opens 20 Dec 2026</p>

                    <ul className="capsules-upcoming" aria-label="Coming up">
                        <li className="capsules-upcoming-item">
                            <span className="capsules-upcoming-name">Where I want to be</span>
                            <span className="capsules-upcoming-when">8 months</span>
                        </li>
                        <li className="capsules-upcoming-item">
                            <span className="capsules-upcoming-name">For my future kids</span>
                            <span className="capsules-upcoming-when">4 years</span>
                        </li>
                    </ul>
                </section>

                {/* ===== COMPOSER ===== */}
                <section className="capsules-composer" aria-label="Seal a new capsule">

                    <div className="capsules-composer-top">
                        <span className="capsules-label">SEAL A NEW CAPSULE</span>
                        <span className="capsules-lock-hint">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                 strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <rect x="4" y="11" width="16" height="10" rx="2"/>
                                <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
                            </svg>
                            Can’t be read until it unlocks
                        </span>
                    </div>

                    <div className="capsules-fields">
                        <label className="capsules-field">
                            <span className="capsules-field-label">TITLE</span>
                            <input className="capsules-input" type="text" placeholder="Give your capsule a name"/>
                        </label>

                        <label className="capsules-field">
                            <span className="capsules-field-label">SUBTITLE</span>
                            <input className="capsules-input" type="text" placeholder="A short teaser"/>
                        </label>
                    </div>

                    <label className="capsules-field">
                        <span className="capsules-field-label">YOUR MESSAGE</span>
                        <textarea
                            className="capsules-input capsules-input--message"
                            placeholder="Dear future me…"
                            rows="6"
                        />
                    </label>

                    <div className="capsules-composer-bottom">
                        <label className="capsules-field capsules-field--date">
                            <span className="capsules-field-label">UNLOCK DATE</span>
                            <input className="capsules-input" type="date"/>
                        </label>

                        <div className="capsules-quick" role="group" aria-label="Quick unlock dates">
                            <button type="button" className="capsules-quick-button">+ 1 month</button>
                            <button type="button" className="capsules-quick-button">+ 1 year</button>
                            <button type="button" className="capsules-quick-button">+ 5 years</button>
                        </div>

                        <button type="button" className="capsules-button capsules-button--primary">
                            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                 strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <rect x="4" y="11" width="16" height="10" rx="2"/>
                                <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
                            </svg>
                            Seal capsule
                        </button>
                    </div>
                </section>

                {/* ===== READY TO OPEN ===== */}
                <section className="capsules-ready" aria-label="Ready to open">
                    <div className="capsules-ready-icon" aria-hidden="true">
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="4" y="11" width="16" height="10" rx="2"/>
                            <path d="M8 11V7a4 4 0 0 1 7.5-2"/>
                        </svg>
                    </div>
                    <div className="capsules-ready-text">
                        <span className="capsules-ready-eyebrow">READY TO OPEN</span>
                        <h3 className="capsules-ready-title">“Advice for after graduation”</h3>
                        <p className="capsules-ready-meta">Unlocked 2 days ago · Sealed 3 years ago</p>
                    </div>
                    <button type="button" className="capsules-button capsules-button--primary">Open capsule</button>
                </section>

                {/* ===== ALL CAPSULES ===== */}
                <section className="capsules-all">

                    <div className="capsules-all-head">
                        <h3 className="capsules-section-title">All capsules</h3>

                        <div className="capsules-filters" role="group" aria-label="Filter capsules">
                            <button type="button" className="capsules-filter capsules-filter--active" aria-pressed="true">All <span>7</span></button>
                            <button type="button" className="capsules-filter" aria-pressed="false">Sealed <span>4</span></button>
                            <button type="button" className="capsules-filter" aria-pressed="false">Ready <span>1</span></button>
                            <button type="button" className="capsules-filter" aria-pressed="false">Opened <span>2</span></button>
                        </div>
                    </div>

                    <div className="capsules-grid">

                        {/* ----- SEALED ----- */}
                        <article className="capsules-card capsules-card--sealed">
                            <div className="capsules-card-top">
                                <span className="capsules-badge">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                         strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <rect x="4" y="11" width="16" height="10" rx="2"/>
                                        <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
                                    </svg>
                                    Sealed
                                </span>
                                <span className="capsules-card-count">14 days</span>
                            </div>
                            <h4 className="capsules-card-title">Letter to 30-year-old me</h4>
                            <p className="capsules-card-sub">A snapshot of who I am right now</p>
                            <p className="capsules-card-blur" aria-hidden="true">
                                Dear future me, I hope you finally learned to slow down and enjoy the small things
                            </p>
                            <div className="capsules-bar"><span style={{width: "68%"}}/></div>
                            <div className="capsules-card-foot">
                                <span className="capsules-card-date">Opens 20 Dec 2026</span>
                            </div>
                        </article>

                        <article className="capsules-card capsules-card--sealed">
                            <div className="capsules-card-top">
                                <span className="capsules-badge">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                         strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <rect x="4" y="11" width="16" height="10" rx="2"/>
                                        <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
                                    </svg>
                                    Sealed
                                </span>
                                <span className="capsules-card-count">8 months</span>
                            </div>
                            <h4 className="capsules-card-title">Where I want to be</h4>
                            <p className="capsules-card-sub">Goals for next summer</p>
                            <p className="capsules-card-blur" aria-hidden="true">
                                By now I hope I’ve moved, finished the degree and finally started running again
                            </p>
                            <div className="capsules-bar"><span style={{width: "35%"}}/></div>
                            <div className="capsules-card-foot">
                                <span className="capsules-card-date">Opens 6 Aug 2027</span>
                            </div>
                        </article>

                        <article className="capsules-card capsules-card--sealed">
                            <div className="capsules-card-top">
                                <span className="capsules-badge">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                         strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <rect x="4" y="11" width="16" height="10" rx="2"/>
                                        <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
                                    </svg>
                                    Sealed
                                </span>
                                <span className="capsules-card-count">4 years</span>
                            </div>
                            <h4 className="capsules-card-title">For my future kids</h4>
                            <p className="capsules-card-sub">Open on a rainy Sunday</p>
                            <p className="capsules-card-blur" aria-hidden="true">
                                There’s a lot I want you to know about the world and about the people who love you
                            </p>
                            <div className="capsules-bar"><span style={{width: "8%"}}/></div>
                            <div className="capsules-card-foot">
                                <span className="capsules-card-date">Opens 1 Jan 2031</span>
                            </div>
                        </article>

                        {/* ----- READY ----- */}
                        <article className="capsules-card capsules-card--ready">
                            <div className="capsules-card-top">
                                <span className="capsules-badge">Ready</span>
                                <span className="capsules-card-count">2 days ago</span>
                            </div>
                            <h4 className="capsules-card-title">Advice for after graduation</h4>
                            <p className="capsules-card-sub">Written the week I finished school</p>
                            <p className="capsules-card-blur" aria-hidden="true">
                                Don’t panic about the plan. Nobody has one. Keep the people who make you laugh
                            </p>
                            <div className="capsules-card-foot">
                                <span className="capsules-card-date">Unlocked 4 Dec 2026</span>
                                <a className="capsules-open" href="#">Open →</a>
                            </div>
                        </article>

                        {/* ----- OPENED ----- */}
                        <article className="capsules-card capsules-card--opened">
                            <div className="capsules-card-top">
                                <span className="capsules-badge">Opened</span>
                                <span className="capsules-card-count">3 weeks ago</span>
                            </div>
                            <h4 className="capsules-card-title">Hello from 2023</h4>
                            <p className="capsules-card-sub">Three years of waiting</p>
                            <p className="capsules-card-text">
                                I’m sitting in the kitchen at 2 a.m. and I can’t sleep. If you’re reading this, I hope
                                the move worked out. I hope you still call mom on Sundays…
                            </p>
                            <div className="capsules-card-foot">
                                <span className="capsules-card-date">Opened 15 Nov 2026</span>
                                <a className="capsules-open" href="#">Read again →</a>
                            </div>
                        </article>

                        <article className="capsules-card capsules-card--opened">
                            <div className="capsules-card-top">
                                <span className="capsules-badge">Opened</span>
                                <span className="capsules-card-count">8 months ago</span>
                            </div>
                            <h4 className="capsules-card-title">A note on turning 25</h4>
                            <p className="capsules-card-sub">Birthday capsule</p>
                            <p className="capsules-card-text">
                                Twenty-five feels like a quiet sort of milestone. Nothing changes, and yet everything
                                feels a little bit different.
                            </p>
                            <div className="capsules-card-foot">
                                <span className="capsules-card-date">Opened 2 Apr 2026</span>
                                <a className="capsules-open" href="#">Read again →</a>
                            </div>
                        </article>

                    </div>
                </section>
            </div>
        </PageTransition>
    );
}

export default TimeCapsulesPage;
