// ===== IMPORTS =====
import Navbar from "../navbar/Navbar.jsx";
import "./AppLayout.css";
import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { useToast } from "../Toast/useToast.js";


function AppLayout({ soundOn, setSoundOn, currentTheme, setTheme, soundLevel, setSoundLevel, language, setLanguage, themeFamily, setThemeFamily }) {

    // ===== HOOKS =====
    const { showToast } = useToast();


    // ===== STATE =====
    const [navbarMode, setNavbarMode] = useState(() => {
        try {
            return localStorage.getItem("navbarMode") === "compact" ? "compact" : "full";
        } catch {
            return "full";
        }
    });

    // ===== DERIVED VALUES =====
    const isCompact = navbarMode === "compact";

    // ===== EFFECTS =====
    useEffect(() => {
        try {
            localStorage.setItem("navbarMode", navbarMode);
        } catch {
            // No storage available: the choice is simply not remembered
        }
    }, [navbarMode]);

    // ===== HANDLERS =====
    function handleToggleCompact() {
        setNavbarMode(isCompact ? "full" : "compact");
        showToast("navbar", navbarMode === "compact" ? "Full navbar" : "Compact navbar");

    }

    // ===== RENDER =====
    return (
        <div className={`app-layout ${isCompact ? "app-layout--compact" : ""}`}>

            {/* ===== NAVBAR ===== */}
            <div className="navbar-grid">
                <Navbar
                    compact={isCompact}
                    onToggleCompact={handleToggleCompact}
                    currentTheme={currentTheme}
                    setTheme={setTheme}
                />
            </div>

            {/* ===== PAGE CONTENT ===== */}
            <main className="app-content">
                <Outlet context={{ navbarMode, setNavbarMode, soundOn, setSoundOn, currentTheme, setTheme, soundLevel, setSoundLevel, language, setLanguage, themeFamily, setThemeFamily }} />
            </main>

        </div>
    );
}

export default AppLayout;
