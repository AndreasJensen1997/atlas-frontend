import "./PageTransition.css";

// Wraps a page and animates it in: the page fades in, then the parts of the page
// (header, toolbar, cards ...) rise into place one after another.
//
// stagger={false} keeps only the quick fade. Use it on pages that have their
// own entrance animations (like the landing page).
function PageTransition({ children, stagger = true }) {
    return (
        <div className={`page-transition ${stagger ? "" : "page-transition--simple"}`}>
            {children}
        </div>
    );
}

export default PageTransition;