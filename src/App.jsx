// ===== IMPORTS =====
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage/RegisterPage.jsx";
import Homepage from "./pages/Homepage/Homepage.jsx";
import FAQPage from "./pages/FAQPage/FAQPage.jsx";
import AboutUsPage from "./pages/AboutUsPage/AboutUsPage.jsx";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage/PrivacyPolicyPage.jsx";
import ContactUsPage from "./pages/ContactUsPage/ContactUsPage.jsx";
import OnboardingPage from "./pages/OnboardingPage/OnboardingPage.jsx";
import HowItWorksPage from "./pages/HowItWorksPage/HowItWorksPage.jsx";
import ZenGardenPage from "./pages/ZenGardenPage/ZenGardenPage.jsx";
import ChaptersPage from "./pages/ChaptersPage/ChaptersPage.jsx";
import SettingsPage from "./pages/settingsPage/SettingsPage.jsx";
import ListsPage from "./pages/listsPage/ListsPage.jsx";
import ScrollProgress from "./components/progressBars/scrollProgress/ScrollProgress.jsx";
import AppLayout from "./components/appLayout/AppLayout.jsx";
import YourPage from "./pages/YourPage/YourPage.jsx";
import ProfilePage from "./pages/ProfilePage/ProfilePage.jsx";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop.js";
import ErrorPage from "./pages/ErrorPage/ErrorPage.jsx";
import MPGPage from "./pages/MPGPage/MPGPage.jsx";
import StoriesPage from "./pages/storiesPage/StoriesPage.jsx";
import MemoriesPage from "./pages/memoriesPage/MemoriesPage.jsx";
import ArtifactsPage from "./pages/artifactsPage/ArtifactsPage.jsx";
import PeoplePage from "./pages/peoplePage/PeoplePage.jsx";
import PlacesPage from "./pages/placesPage/PlacesPage.jsx";
import CreatePage from "./pages/CreatePage/CreatePage.jsx";
import DetailPage from "./pages/DetailPage/DetailPage.jsx";
import LandingPage from "./pages/LandingPage/LandingPage.jsx";
import ProtectedRoute from "./components/protectedRoute/ProtectedRoute.jsx";
import EditPage from "./pages/editPage/EditPage.jsx";
import ActionCompletePage from "./pages/actionCompletePage/ActionCompletePage.jsx";
import ReminiscePage from "./pages/reminiscePage/ReminiscePage.jsx";
import FragmentsPage from "./pages/fragmentsPage/FragmentsPage.jsx";
import TimeCapsulesPage from "./pages/timeCapsulesPage/TimeCapsulesPage.jsx";
import ToastProvider from "./components/Toast/ToastProvider.jsx";
import TermsOfServicePage from "./pages/termsPage/TermsOfServicePage.jsx";
import CookiePolicyPage from "./pages/CookiePolicyPage/CookiePolicyPage.jsx";
import HelpCenterPage from "./pages/HelpCenterPage/HelpCenterPage.jsx";
import FeedbackPage from "./pages/feedbackPage/FeedbackPage.jsx";
import ChangelogPage from "./pages/ChangelogPage/ChangelogPage.jsx";

function App() {
    // ===== STATE =====
    const [soundOn, setSoundOn] = useState(() => {
        const savedSound = localStorage.getItem("soundOn");
        return savedSound !== null ? JSON.parse(savedSound) : false;
    });

    const [currentTheme, setTheme] = useState(() => {
        return localStorage.getItem("theme") === "dark" ? "dark" : "light";
    });

    const [themeFamily, setThemeFamily] = useState(() => {
        return localStorage.getItem("themeFamily") || "original";
    });

    const [currentLanguage, setLanguage] = useState(() => {
        return localStorage.getItem("language") || "en";
    });

    const [soundLevel, setSoundLevel] = useState(() => {
        const saved = localStorage.getItem("soundLevel");
        return saved !== null ? JSON.parse(saved) : 0.5;
    });

    // ===== EFFECTS =====
    useEffect(() => {
        localStorage.setItem("soundOn", JSON.stringify(soundOn));
        localStorage.setItem("soundLevel", JSON.stringify(soundLevel));
    }, [soundOn, soundLevel]);

    useEffect(() => {
        localStorage.setItem("theme", currentTheme);
        localStorage.setItem("themeFamily", themeFamily);
        document.documentElement.setAttribute("data-mode", currentTheme);
        document.documentElement.setAttribute("data-theme", themeFamily);
    }, [currentTheme, themeFamily]);

    useEffect(() => {
        localStorage.setItem("language", currentLanguage);
        document.documentElement.setAttribute("language", currentLanguage);
    }, [currentLanguage]);

    // ===== RENDER =====
    return (
        <BrowserRouter>
            <ToastProvider>
                <ScrollToTop />
                <ScrollProgress />
                <Routes>
                    {/* ===== LANDING, LOGIN AND REGISTER ===== */}
                    <Route path="/" element={<LandingPage soundOn={soundOn} setSoundOn={setSoundOn} currentTheme={currentTheme}
                        setTheme={setTheme} soundLevel={soundLevel} setSoundLevel={setSoundLevel} />} />
                    <Route path="/login" element={<LoginPage soundOn={soundOn} setSoundOn={setSoundOn} currentTheme={currentTheme}
                        setTheme={setTheme} soundLevel={soundLevel} setSoundLevel={setSoundLevel} />} />
                    <Route
                        path="/register"
                        element={
                            <RegisterPage
                                soundOn={soundOn}
                                setSoundOn={setSoundOn}
                                currentTheme={currentTheme}
                                setTheme={setTheme}
                                soundLevel={soundLevel}
                                setSoundLevel={setSoundLevel}
                            />
                        }
                    />

                    {/* ===== INFORMATION PAGES ===== */}
                    <Route path="/faq" element={<FAQPage />} />
                    <Route path="/about" element={<AboutUsPage />} />
                    <Route path="/privacy" element={<PrivacyPolicyPage />} />
                    <Route path="/contact" element={<ContactUsPage />} />
                    <Route path="/how-it-works" element={<HowItWorksPage />} />
                    <Route path="/tos" element={<TermsOfServicePage />} />
                    <Route path="/cookies" element={<CookiePolicyPage />} />
                    <Route path="/help-center" element={<HelpCenterPage />} />
                    <Route path="/feedback" element={<FeedbackPage />} />
                    <Route path="/changelog" element={<ChangelogPage />} />

                    {/* ===== MAIN PAGES ===== */}
                    <Route element={<ProtectedRoute />}>
                        <Route
                            element={
                                <AppLayout
                                    soundOn={soundOn}
                                    setSoundOn={setSoundOn}
                                    currentTheme={currentTheme}
                                    setTheme={setTheme}
                                    soundLevel={soundLevel}
                                    setSoundLevel={setSoundLevel}
                                    language={currentLanguage}
                                    setLanguage={setLanguage}
                                    themeFamily={themeFamily}
                                    setThemeFamily={setThemeFamily}
                                />
                            }
                        >
                            <Route path="/home" element={<Homepage />} />
                            <Route path="/your-page" element={<YourPage />} />
                            <Route path="/chapters" element={<ChaptersPage />} />
                            <Route path="/stories" element={<StoriesPage />} />
                            <Route path="/memories" element={<MemoriesPage />} />
                            <Route path="/artifacts" element={<ArtifactsPage />} />
                            <Route path="/people" element={<PeoplePage />} />
                            <Route path="/places" element={<PlacesPage />} />
                            <Route path="/lists" element={<ListsPage />} />
                            <Route path="/friends" element={<ChaptersPage />} />
                            <Route path="/timeline" element={<ChaptersPage />} />
                            <Route path="/time-capsule" element={<TimeCapsulesPage />} />
                            <Route path="/fragments" element={<FragmentsPage />} />
                            <Route path="/mpg" element={<MPGPage />} />
                            <Route path="/zen-garden" element={<ZenGardenPage />} />
                            <Route path="/settings" element={<SettingsPage />} />
                            <Route path="/profile" element={<ProfilePage />} />
                            <Route path="/create/:pageType" element={<CreatePage />} />
                            <Route path="/detail/:pageType/:id" element={<DetailPage />} />
                            <Route path="/edit/:pageType/:id" element={<EditPage />} />
                            <Route path="/action-complete" element={<ActionCompletePage />} />
                            <Route path="/reminisce" element={<ReminiscePage />} />
                        </Route>

                        {/* ===== ONBOARDING ===== */}
                        <Route
                            path="/onboarding"
                            element={
                                <OnboardingPage
                                    soundOn={soundOn}
                                    setSoundOn={setSoundOn}
                                    soundLevel={soundLevel}
                                />
                            }
                        />
                    </Route>

                    {/* ===== ERROR 404 ===== */}
                    <Route path="*" element={<ErrorPage />} />
                </Routes>
            </ToastProvider>
        </BrowserRouter>
    );
}

export default App;
