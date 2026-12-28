// ===== IMPORTS =====
import "../../pages/PrivacyPolicyPage/PrivacyPolicyPage.css"; // the same look as the privacy page
import "./LegalPage.css";
import { Link } from "react-router-dom";
import PageTransition from "../PageTransition/PageTransition.jsx";
import ReturnButton from "../returnButton/ReturnButton.jsx";

// One page for all the legal texts (terms, cookies, ...). It looks exactly like the privacy page.
//
// title, intro, updated:  the header
// sections:               [{ heading, paragraphs: [...], list: [...] }]   (paragraphs and list are optional)
// contactText:            the text in the last section, above the "Contact Atlas" button
function LegalPage({ title, intro, updated, sections, contactText }) {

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
                    <p className="privacy-eyebrow">ATLAS</p>
                    <h1>{title}</h1>
                    <p className="privacy-intro">{intro}</p>
                    <p className="privacy-updated">Last updated: {updated}</p>
                </header>

                {/* ===== CONTENT ===== */}
                <div className="privacy-content">

                    {sections.map((section, index) => (
                        <section key={section.heading} className="privacy-section">
                            <h2>{index + 1}. {section.heading}</h2>

                            {section.paragraphs?.map((text) => (
                                <p key={text}>{text}</p>
                            ))}

                            {section.list && (
                                <ul className="list-overview">
                                    {section.list.map((item) => (
                                        <li key={item} className="list-items">{item}</li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    ))}

                    {/* ===== CONTACT ===== */}
                    <section className="privacy-section privacy-contact">
                        <h2>{sections.length + 1}. Contact</h2>
                        <p>{contactText}</p>
                        <Link to="/contact" className="privacy-contact-button legal-contact-link">
                            Contact Atlas
                        </Link>
                    </section>

                </div>
            </main>
        </PageTransition>
    );
}

export default LegalPage;
