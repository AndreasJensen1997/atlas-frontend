// ===== IMPORTS =====
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {

    // ===== HOOKS =====
    const { pathname } = useLocation();

    // ===== EFFECTS =====
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

export default ScrollToTop;
