import "./DetailLayout.css";
import PageTransition from "../PageTransition/PageTransition.jsx";
import { Link } from "react-router-dom";

// The layout shared by "Your page" and every detail page (chapter, person, ...).
//
//   title      the big heading                         "Early life"
//   subtitle   the small line under it                 "Chapter · Last edited 24. november 2026"
//   action     (optional) a button next to the title   <PopUp>...<a className="detail-action-button">Edit</a></PopUp>
//   aside      (optional) the box in the right column  <DetailBox ... />
//   children   the text and sections in the left column
//
// The layout only decides WHERE things go. What they contain is up to the page.
function DetailLayout({ title, subtitle, action, aside, children, pageType, id }) {
    return (
        <PageTransition>
            <div className="detail-grid">

                {/* ===== LEFT: header + content ===== */}
                <div className="detail-main">
                    <div className="detail-header">
                        <div className="detail-title-row">
                            <h1 className="detail-title">{title}</h1>
                            <Link to={`/edit/${pageType}/${id}`} className="edit-button">Edit</Link>
                            {action}
                        </div>
                        <p className="detail-subtitle">{subtitle}</p>
                    </div>

                    <div className="detail-divider">
                        <span className="detail-divider-line" />
                    </div>

                    <div className="detail-content">{children}</div>
                </div>

                {/* ===== RIGHT: the box (owned by its own component) ===== */}
                {aside && <aside className="detail-aside">{aside}</aside>}

            </div>
        </PageTransition>
    );
}

export default DetailLayout;