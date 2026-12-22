// Three small pictures that show how to make a mention: select words, pick a page, done.
// The pictures are only shapes (spans), so they follow the theme and dark mode by themselves.
function MentionHowTo() {
    return (
        <div className="ob-examples">
            <ul className="ob-examples__grid">

                {/* 1. Select words */}
                <li className="ob-howto">
                    <span className="ob-example__box" aria-hidden="true">
                        <span className="ob-mini">
                            <span className="ob-mini__row">
                                <span className="ob-mini__bar" style={{ width: "30%" }} />
                                <span className="ob-mini__bar ob-mini__bar--selected" style={{ width: "36%" }} />
                                <span className="ob-mini__bar" style={{ width: "22%" }} />
                            </span>
                            <span className="ob-mini__row">
                                <span className="ob-mini__bar" style={{ width: "70%" }} />
                            </span>
                            <span className="ob-mini__pill">Link</span>
                        </span>
                    </span>
                    <span className="ob-example__label">1. Select words while editing</span>
                </li>

                {/* 2. Pick a page */}
                <li className="ob-howto">
                    <span className="ob-example__box" aria-hidden="true">
                        <span className="ob-mini">
                            <span className="ob-mini__item" />
                            <span className="ob-mini__item ob-mini__item--on" />
                            <span className="ob-mini__item" />
                        </span>
                    </span>
                    <span className="ob-example__label">2. Pick the page to link to</span>
                </li>

                {/* 3. Linked */}
                <li className="ob-howto">
                    <span className="ob-example__box" aria-hidden="true">
                        <span className="ob-mini">
                            <span className="ob-mini__row">
                                <span className="ob-mini__bar" style={{ width: "30%" }} />
                                <span className="ob-mini__bar ob-mini__bar--linked" style={{ width: "36%" }} />
                                <span className="ob-mini__bar" style={{ width: "22%" }} />
                            </span>
                            <span className="ob-mini__row">
                                <span className="ob-mini__bar" style={{ width: "70%" }} />
                            </span>
                            <span className="ob-mini__pill ob-mini__pill--arrow">→ Page</span>
                        </span>
                    </span>
                    <span className="ob-example__label">3. The words become a link</span>
                </li>

            </ul>

            <p className="ob-preview-hint">
                Try it on the edit page of any chapter, story, memory or artifact etc...
            </p>
        </div>
    );
}

export default MentionHowTo;