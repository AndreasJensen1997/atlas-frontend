// ===== IMPORTS =====
import "./DetailLayout.css";
import PageTransition from "../PageTransition/PageTransition.jsx";
import { Link } from "react-router-dom";

function DetailLayout({ title, subtitle, action, aside, children, pageType, id }) {

    // ===== RENDER =====
    return (
        <PageTransition>
            <div className="detail-grid">

                {/* ===== MAIN COLUMN ===== */}
                <div className="detail-main">

                    {/* ----- HEADER ----- */}
                    <div className="detail-header">
                        <div className="detail-title-row">
                            <h1 className="detail-title">{title}</h1>
                            {pageType && (
                                <Link to={`/edit/${pageType}/${id}`} className="detail-edit-button">
                                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <path d="M9.08596 2.91376L13.0866 6.91438L4.3994 15.6016L0.832527 15.9953C0.355027 16.0481 -0.0484106 15.6444 0.00471439 15.1669L0.401589 11.5975L9.08596 2.91376ZM15.561 2.31813L13.6825 0.439697C13.0966 -0.14624 12.1463 -0.14624 11.5603 0.439697L9.79315 2.20688L13.7938 6.20751L15.561 4.44032C16.1469 3.85407 16.1469 2.90407 15.561 2.31813Z" fill="white" />
                                    </svg>
                                    Edit
                                </Link>
                            )}
                            {action}
                        </div>
                        <p className="detail-subtitle">{subtitle}</p>
                    </div>

                    <hr className="detail-divider" />

                    {/* ----- CONTENT ----- */}
                    <div className="detail-content">{children}</div>
                </div>

                {/* ===== INFO BOX ===== */}
                {aside && <aside className="detail-aside">{aside}</aside>}

            </div>
        </PageTransition>
    );
}

export default DetailLayout;
