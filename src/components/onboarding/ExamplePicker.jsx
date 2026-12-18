// ===== IMPORTS =====
import { useState } from "react";

// Three example cards. Tap one to see a preview, tap it again to close the preview.
function ExamplePicker({ examples, kind }) {

    // ===== STATE =====
    const [selectedId, setSelectedId] = useState(null);

    // ===== DERIVED VALUES =====
    const selected = examples.find((example) => example.id === selectedId);

    // ===== RENDER =====
    return (
        <div className="ob-examples">

            {/* ===== EXAMPLES ===== */}
            <ul className="ob-examples__grid">
                {examples.map(({ id, label, Icon }) => (
                    <li key={id}>
                        <button
                            type="button"
                            className={`ob-example ${id === selectedId ? "ob-example--on" : ""}`}
                            aria-pressed={id === selectedId}
                            onClick={() => setSelectedId(id === selectedId ? null : id)}
                        >
                            <span className="ob-example__box">
                                <Icon className="ob-icon" />
                            </span>
                            <span className="ob-example__label">{label}</span>
                        </button>
                    </li>
                ))}
            </ul>

            {/* ===== PREVIEW ===== */}
            {/* aria-live: a screen reader reads the preview out when it changes */}
            <div className="ob-preview-slot" aria-live="polite">
                {selected ? (
                    <article key={selected.id} className="ob-preview">
                        <div className="ob-preview__thumb" style={{ backgroundColor: selected.color }} aria-hidden="true">
                            <selected.Icon className="ob-icon" />
                        </div>
                        <div className="ob-preview__body">
                            <p className="ob-preview__kind">{kind}</p>
                            <h2 className="ob-preview__title">{selected.preview.title}</h2>
                            <p className="ob-preview__meta">{selected.preview.meta}</p>
                            <p className="ob-preview__text">{selected.preview.text}</p>
                        </div>
                    </article>
                ) : (
                    <p className="ob-preview-hint">Tap an example to see how it could look in Atlas</p>
                )}
            </div>
        </div>
    );
}

export default ExamplePicker;
