/*===== IMPORTS  =====*/
import "./DetailLayout.css";
import PageTransition from "../PageTransition/PageTransition.jsx";
import { Link } from "react-router-dom";


function DetailLayout({ title, subtitle, action, aside, children, pageType, id }) {

    /*===== RENDER  =====*/
    return (
        <PageTransition>
            <div className="detail-grid">

                {/* ===== LEFT: HEADER + CONTENT ===== */}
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

                {/* ===== RIGHT: INFO BOX ===== */}
                {aside && <aside className="detail-aside">{aside}</aside>}

            </div>
        </PageTransition>
    );
}

export default DetailLayout;