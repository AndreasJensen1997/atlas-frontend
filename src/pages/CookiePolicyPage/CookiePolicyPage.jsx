import LegalPage from "../../components/LegalPage/LegalPage.jsx";

// What Atlas keeps in your browser. This list matches what the app really stores
// (the keys in localStorage: token, theme, themeFamily, soundOn, soundLevel, language, navbarMode).
const SECTIONS = [
    {
        heading: "What Are Cookies?",
        paragraphs: [
            "Cookies are small pieces of information that a website saves in your browser. Browsers also have a similar storage called local storage. In this policy we use \"cookies\" for both.",
        ],
    },
    {
        heading: "How Atlas Uses Them",
        paragraphs: [
            "Atlas only stores what it needs to work and to remember your choices. We do not use cookies to advertise to you, and we do not build a profile of what you do.",
        ],
    },
    {
        heading: "What We Store",
        paragraphs: [
            "These are the things Atlas saves in your browser:",
        ],
        list: [
            "Your login: a token that keeps you signed in, so you do not have to log in on every page. It is removed when you log out.",
            "Your appearance: your chosen theme, light or dark mode, and the size of the navigation bar.",
            "Your sound settings: whether sound is on and how loud it is.",
            "Your language: the language you picked in the settings.",
        ],
    },
    {
        heading: "Third Parties",
        paragraphs: [
            "Atlas does not use advertising or tracking services from other companies, and it does not share what is stored in your browser with anyone.",
        ],
    },
    {
        heading: "Your Choices",
        paragraphs: [
            "You can delete what Atlas has stored at any time, either by logging out or by clearing the site data in your browser's settings.",
            "Because the login token is needed for Atlas to work, blocking it means you will not be able to stay signed in. Your appearance and sound settings will simply start over with the standard values.",
        ],
    },
    {
        heading: "Changes to This Policy",
        paragraphs: [
            "If Atlas starts to store something new in your browser, we will update this policy and make the new version available in the application.",
        ],
    },
];

function CookiePolicyPage() {
    return (
        <LegalPage
            title="Cookie Policy"
            intro="Atlas keeps a few small things in your browser, just enough to keep you signed in and to remember how you like it. This is what they are."
            updated="December 2026"
            sections={SECTIONS}
            contactText="If you have questions about how Atlas uses cookies, please contact the Atlas team."
        />
    );
}

export default CookiePolicyPage;
