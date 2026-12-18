// ===== IMPORTS =====
import PageTransition from "../../components/PageTransition/PageTransition";
import "./ZenGardenPage.css";

// A static design: the content is example data until the page is connected to the API
function ZenGardenPage() {

    // ===== RENDER =====
    return (
        <PageTransition>

            <div className="zengarden-page-grid">
                {/* ===== HEADER ===== */}
                <div className="zengarden-header">
                    <h1 className="zengarden-title">Zen Garden</h1>
                    <p className="zengarden-introduction">
                        A quiet place for the moments that matter. Plant memories, stories and people in a garden, then take a slow walk through it
                    </p>
                </div>

                {/* ===== CHOOSE A GARDEN ===== */}
                <div className="zengarden-picker" role="group" aria-label="Choose a garden">
                    <button type="button" className="zengarden-garden-chip zengarden-garden-chip--active" aria-pressed="true">
                        Japan 2025 <span>6</span>
                    </button>
                    <button type="button" className="zengarden-garden-chip" aria-pressed="false">
                        My people <span>18</span>
                    </button>
                    <button type="button" className="zengarden-garden-chip" aria-pressed="false">
                        Childhood <span>9</span>
                    </button>
                    <button type="button" className="zengarden-garden-chip zengarden-garden-chip--new">
                        + New garden
                    </button>
                </div>

                {/* ===== GARDEN ===== */}
                <section className="zengarden-stage" aria-label="The garden: Japan 2025">

                    {/* The dotted path shows the order of the walk */}
                    <svg className="zengarden-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M10 58 C16 40, 22 32, 28 32 C36 32, 34 72, 40 72 C47 72, 46 48, 52 48 C60 48, 62 24, 68 24 C78 24, 80 58, 86 58"/>
                    </svg>

                    <span className="zengarden-stage-label">JAPAN 2025 · 6 THINGS PLANTED</span>

                    {/* ----- TORII (PLACE) ----- */}
                    <button type="button" className="zengarden-item zengarden-item--torii" style={{left: "10%", top: "58%"}}>
                        <span className="zengarden-ripple" aria-hidden="true"/>
                        <svg viewBox="0 0 100 80" aria-hidden="true">
                            <rect className="zg-torii" x="14" y="26" width="8" height="52" rx="1"/>
                            <rect className="zg-torii" x="78" y="26" width="8" height="52" rx="1"/>
                            <rect className="zg-torii" x="4" y="14" width="92" height="9" rx="2"/>
                            <rect className="zg-torii zg-torii--dark" x="10" y="30" width="80" height="6" rx="1"/>
                        </svg>
                        <span className="zengarden-tip"><b>Fushimi Inari</b><small>Place · Kyoto</small></span>
                    </button>

                    {/* ----- LANTERN (MEMORY) ----- */}
                    <button type="button" className="zengarden-item zengarden-item--lantern" style={{left: "28%", top: "32%"}}>
                        <span className="zengarden-ripple" aria-hidden="true"/>
                        <svg viewBox="0 0 60 100" aria-hidden="true">
                            <path className="zg-stone-body" d="M4 26 L30 6 L56 26 Z"/>
                            <rect className="zg-stone-body" x="14" y="26" width="32" height="6"/>
                            <rect className="zg-lantern-light" x="18" y="32" width="24" height="22" rx="2"/>
                            <rect className="zg-stone-body" x="14" y="54" width="32" height="6"/>
                            <rect className="zg-stone-body" x="24" y="60" width="12" height="24"/>
                            <rect className="zg-stone-body" x="14" y="84" width="32" height="9" rx="2"/>
                        </svg>
                        <span className="zengarden-tip"><b>The train to Hakodate</b><small>Memory · 18 Mar 2025</small></span>
                    </button>

                    {/* ----- LANTERN (MEMORY) ----- */}
                    <button type="button" className="zengarden-item zengarden-item--lantern" style={{left: "40%", top: "72%"}}>
                        <span className="zengarden-ripple" aria-hidden="true"/>
                        <svg viewBox="0 0 60 100" aria-hidden="true">
                            <path className="zg-stone-body" d="M4 26 L30 6 L56 26 Z"/>
                            <rect className="zg-stone-body" x="14" y="26" width="32" height="6"/>
                            <rect className="zg-lantern-light" x="18" y="32" width="24" height="22" rx="2"/>
                            <rect className="zg-stone-body" x="14" y="54" width="32" height="6"/>
                            <rect className="zg-stone-body" x="24" y="60" width="12" height="24"/>
                            <rect className="zg-stone-body" x="14" y="84" width="32" height="9" rx="2"/>
                        </svg>
                        <span className="zengarden-tip"><b>Cherry blossoms</b><small>Memory · Tokyo, spring</small></span>
                    </button>

                    {/* ----- BOULDER (STORY) ----- */}
                    <button type="button" className="zengarden-item zengarden-item--boulder zengarden-item--active" style={{left: "52%", top: "48%"}}>
                        <span className="zengarden-ripple" aria-hidden="true"/>
                        <svg viewBox="0 0 100 70" aria-hidden="true">
                            <path className="zg-stone-body" d="M6 60 C0 38 18 8 50 6 C82 4 100 36 94 58 C90 68 12 70 6 60Z"/>
                            <path className="zg-stone-shade" d="M10 56 C30 66 74 66 92 54 C90 68 12 70 10 56Z"/>
                            <ellipse className="zg-stone-light" cx="38" cy="22" rx="16" ry="8" transform="rotate(-18 38 22)"/>
                            <path className="zg-moss" d="M56 14 C66 10 80 18 84 28 C74 22 64 20 56 14Z"/>
                        </svg>
                        <span className="zengarden-tip"><b>Forty-five days of solitude</b><small>Story · Japan, 2025</small></span>
                    </button>

                    {/* ----- CAIRN (ARTIFACT) ----- */}
                    <button type="button" className="zengarden-item zengarden-item--cairn" style={{left: "68%", top: "24%"}}>
                        <span className="zengarden-ripple" aria-hidden="true"/>
                        <svg viewBox="0 0 60 70" aria-hidden="true">
                            <ellipse className="zg-stone-body" cx="30" cy="56" rx="26" ry="11"/>
                            <ellipse className="zg-stone-light" cx="24" cy="52" rx="10" ry="3.5"/>
                            <ellipse className="zg-stone-body" cx="30" cy="38" rx="18" ry="9"/>
                            <ellipse className="zg-stone-light" cx="26" cy="35" rx="7" ry="2.8"/>
                            <ellipse className="zg-stone-body" cx="30" cy="23" rx="11" ry="7"/>
                            <ellipse className="zg-stone-body" cx="30" cy="12" rx="6" ry="4.5"/>
                        </svg>
                        <span className="zengarden-tip"><b>Ticket stub, Shinkansen</b><small>Artifact · Souvenir</small></span>
                    </button>

                    {/* ----- SAKURA (PERSON) ----- */}
                    <button type="button" className="zengarden-item zengarden-item--sakura" style={{left: "86%", top: "58%"}}>
                        <span className="zengarden-ripple" aria-hidden="true"/>
                        <svg viewBox="0 0 100 110" aria-hidden="true">
                            <path className="zg-trunk" d="M48 104 C50 80 44 66 38 52 C44 58 50 60 52 56 C56 66 54 84 56 104Z"/>
                            <circle className="zg-blossom" cx="50" cy="30" r="24"/>
                            <circle className="zg-blossom zg-blossom--light" cx="28" cy="42" r="17"/>
                            <circle className="zg-blossom" cx="72" cy="42" r="18"/>
                            <circle className="zg-blossom zg-blossom--light" cx="50" cy="48" r="16"/>
                            <circle className="zg-blossom zg-blossom--deep" cx="60" cy="24" r="8"/>
                        </svg>
                        <span className="zengarden-tip"><b>Yuki</b><small>Person · Friend in Kyoto</small></span>
                    </button>
                </section>

                {/* ===== SIDE: WALK AND SYMBOLS ===== */}
                <aside className="zengarden-side">

                    <section className="zengarden-card">
                        <span className="zengarden-label">STROLL THROUGH THE GARDEN</span>

                        <div className="zengarden-stop">
                            <span className="zengarden-stop-count">Stop 4 of 6</span>
                            <h2 className="zengarden-stop-title">Forty-five days of solitude</h2>
                            <p className="zengarden-stop-meta">Story · Japan, 2025</p>
                            <p className="zengarden-stop-text">
                                I came for the cities and stayed for the quiet. Somewhere between Hakodate and the
                                mountains, the days stopped having names…
                            </p>
                        </div>

                        <ol className="zengarden-dots" aria-label="Stops">
                            <li className="zengarden-dot zengarden-dot--done"/>
                            <li className="zengarden-dot zengarden-dot--done"/>
                            <li className="zengarden-dot zengarden-dot--done"/>
                            <li className="zengarden-dot zengarden-dot--active"/>
                            <li className="zengarden-dot"/>
                            <li className="zengarden-dot"/>
                        </ol>

                        <div className="zengarden-stroll-actions">
                            <button type="button" className="zengarden-button zengarden-button--secondary">← Previous</button>
                            <button type="button" className="zengarden-button zengarden-button--primary">Next stop →</button>
                        </div>
                    </section>

                    <section className="zengarden-card">
                        <span className="zengarden-label">WHAT GROWS HERE</span>
                        <ul className="zengarden-legend">
                            <li className="zengarden-legend-item">
                                <svg className="zengarden-legend-icon" viewBox="0 0 100 70" aria-hidden="true">
                                    <path className="zg-stone-body" d="M6 60 C0 38 18 8 50 6 C82 4 100 36 94 58 C90 68 12 70 6 60Z"/>
                                </svg>
                                <span className="zengarden-legend-name">Stories</span>
                                <span className="zengarden-legend-note">Boulders</span>
                                <span className="zengarden-legend-count">1</span>
                            </li>
                            <li className="zengarden-legend-item">
                                <svg className="zengarden-legend-icon" viewBox="0 0 60 100" aria-hidden="true">
                                    <path className="zg-stone-body" d="M4 26 L30 6 L56 26 Z"/>
                                    <rect className="zg-lantern-light" x="18" y="30" width="24" height="26" rx="2"/>
                                    <rect className="zg-stone-body" x="14" y="56" width="32" height="8"/>
                                </svg>
                                <span className="zengarden-legend-name">Memories</span>
                                <span className="zengarden-legend-note">Lanterns</span>
                                <span className="zengarden-legend-count">2</span>
                            </li>
                            <li className="zengarden-legend-item">
                                <svg className="zengarden-legend-icon" viewBox="0 0 60 70" aria-hidden="true">
                                    <ellipse className="zg-stone-body" cx="30" cy="56" rx="26" ry="11"/>
                                    <ellipse className="zg-stone-body" cx="30" cy="38" rx="18" ry="9"/>
                                    <ellipse className="zg-stone-body" cx="30" cy="22" rx="10" ry="7"/>
                                </svg>
                                <span className="zengarden-legend-name">Artifacts</span>
                                <span className="zengarden-legend-note">Stone stacks</span>
                                <span className="zengarden-legend-count">1</span>
                            </li>
                            <li className="zengarden-legend-item">
                                <svg className="zengarden-legend-icon" viewBox="0 0 100 110" aria-hidden="true">
                                    <path className="zg-trunk" d="M48 104 C50 80 44 66 38 52 C44 58 50 60 52 56 C56 66 54 84 56 104Z"/>
                                    <circle className="zg-blossom" cx="50" cy="34" r="28"/>
                                    <circle className="zg-blossom zg-blossom--light" cx="30" cy="48" r="18"/>
                                    <circle className="zg-blossom" cx="72" cy="48" r="18"/>
                                </svg>
                                <span className="zengarden-legend-name">People</span>
                                <span className="zengarden-legend-note">Cherry trees</span>
                                <span className="zengarden-legend-count">1</span>
                            </li>
                            <li className="zengarden-legend-item">
                                <svg className="zengarden-legend-icon" viewBox="0 0 100 80" aria-hidden="true">
                                    <rect className="zg-torii" x="14" y="26" width="8" height="52"/>
                                    <rect className="zg-torii" x="78" y="26" width="8" height="52"/>
                                    <rect className="zg-torii" x="4" y="14" width="92" height="10" rx="2"/>
                                </svg>
                                <span className="zengarden-legend-name">Places</span>
                                <span className="zengarden-legend-note">Torii gates</span>
                                <span className="zengarden-legend-count">1</span>
                            </li>
                        </ul>

                        <button type="button" className="zengarden-button zengarden-button--primary zengarden-button--full">
                            + Plant something
                        </button>
                    </section>

                </aside>

                {/* ===== YOUR GARDENS ===== */}
                <section className="zengarden-gardens">
                    <h3 className="zengarden-section-title">Your gardens</h3>

                    <div className="zengarden-gardens-row">

                        <a className="zengarden-mini" href="#">
                            <div className="zengarden-mini-art zengarden-mini-art--one" aria-hidden="true">
                                <span/><span/><span/>
                            </div>
                            <div className="zengarden-mini-body">
                                <h4 className="zengarden-mini-title">Japan 2025</h4>
                                <p className="zengarden-mini-text">A journey, in six quiet stops</p>
                                <span className="zengarden-mini-count">6 planted</span>
                            </div>
                        </a>

                        <a className="zengarden-mini" href="#">
                            <div className="zengarden-mini-art zengarden-mini-art--two" aria-hidden="true">
                                <span/><span/><span/>
                            </div>
                            <div className="zengarden-mini-body">
                                <h4 className="zengarden-mini-title">My people</h4>
                                <p className="zengarden-mini-text">Everyone who shaped the story</p>
                                <span className="zengarden-mini-count">18 planted</span>
                            </div>
                        </a>

                        <a className="zengarden-mini" href="#">
                            <div className="zengarden-mini-art zengarden-mini-art--three" aria-hidden="true">
                                <span/><span/><span/>
                            </div>
                            <div className="zengarden-mini-body">
                                <h4 className="zengarden-mini-title">Childhood</h4>
                                <p className="zengarden-mini-text">Summers, bikes and grandparents</p>
                                <span className="zengarden-mini-count">9 planted</span>
                            </div>
                        </a>

                        <button type="button" className="zengarden-mini zengarden-mini--new">
                            <span className="zengarden-mini-plus" aria-hidden="true">+</span>
                            <span className="zengarden-mini-newtext">Start a new garden</span>
                        </button>

                    </div>
                </section>
            </div>
        </PageTransition>
    );
}

export default ZenGardenPage;
