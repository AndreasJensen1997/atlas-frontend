// ===== IMPORTS =====
import "./PageTransition.css";

// The page fades in, then its parts rise into place one after another.
// stagger={false} keeps only the fade, for pages with their own entrance animations.
function PageTransition({ children, stagger = true }) {

    // ===== RENDER =====
    return (
        <div className={`page-transition ${stagger ? "" : "page-transition--simple"}`}>
            {children}
        </div>
    );
}

export default PageTransition;
