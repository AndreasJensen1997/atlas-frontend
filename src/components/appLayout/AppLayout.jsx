import Navbar from "../navbar/Navbar.jsx";
import "./AppLayout.css";
import Footer from "../footer/Footer.jsx";
import {Outlet} from "react-router-dom";
import {useEffect, useState} from "react";

function AppLayout({soundOn, setSoundOn, currentTheme, setTheme, soundLevel, setSoundLevel, language, setLanguage, themeFamily, setThemeFamily }) {

    const [navbarMode, setNavbarMode] = useState(() => {
        try {
            return localStorage.getItem("navbarMode") === "compact" ? "compact" : "full";
        } catch {
            return "full";
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem("navbarMode", navbarMode);
        } catch {
            // ingen storage: valget glemmes bare
        }
    }, [navbarMode]);

    const compact = navbarMode === "compact";

    return (
        <>
            <div className={`app-layout ${compact ? "app-layout--compact" : ""}`}>
                <div className="navbar-grid">
                    <Navbar
                        compact={compact}
                        onToggleCompact={() => setNavbarMode(compact ? "full" : "compact")}
                        currentTheme={currentTheme}
                        setTheme={setTheme}/>
                </div>

                <main className="app-content">
                    <Outlet context={{navbarMode, setNavbarMode, soundOn, setSoundOn, currentTheme, setTheme, soundLevel, setSoundLevel, language, setLanguage, themeFamily, setThemeFamily}}/>
                </main>
            </div>
           
        </>
    );
}

export default AppLayout;