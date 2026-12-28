import LegalPage from "../../components/LegalPage/legalPage.jsx";

// All the text of the terms lives here. To change a section, change it in this list.
const SECTIONS = [
    {
        heading: "Acceptance of These Terms",
        paragraphs: [
            "By creating an account or using Atlas, you agree to these Terms of Service. If you do not agree with them, please do not use the application.",
            "These terms apply to everyone who uses Atlas, whether you only browse the public pages or write in your own Atlas every day.",
        ],
    },
    {
        heading: "Your Account",
        paragraphs: [
            "You need an account to use most of Atlas. You are responsible for the information you give us, and for keeping your password safe.",
        ],
        list: [
            "Give a real name and an email address you can access.",
            "Keep your password to yourself and choose one that is hard to guess.",
            "Tell us if you believe someone else has gained access to your account.",
        ],
    },
    {
        heading: "Your Content",
        paragraphs: [
            "The chapters, stories, memories, artifacts, people, places and pictures you add to Atlas belong to you. We do not claim ownership of them.",
            "To run Atlas, you give us permission to store your content and show it to you, and to the people you choose to share it with. This permission ends when you delete the content or your account.",
        ],
    },
    {
        heading: "Visibility and Sharing",
        paragraphs: [
            "Every page in Atlas is private by default. You decide whether a page stays private or becomes public. Please think about who may see a page before you make it public, especially if it mentions other people.",
        ],
    },
    {
        heading: "Acceptable Use",
        paragraphs: [
            "Atlas is a place for your own story. When you use it, you agree not to:",
        ],
        list: [
            "Upload content that is illegal, or that you do not have the right to share.",
            "Use Atlas to harass, threaten or publish private information about other people.",
            "Try to break into other accounts, or to disturb or overload the service.",
            "Use automated tools to collect content from Atlas.",
        ],
    },
    {
        heading: "Availability of the Service",
        paragraphs: [
            "We work to keep Atlas available and your content safe, but we cannot promise that it will always run without interruptions or errors. We may update, change or pause parts of the service as Atlas develops.",
            "We recommend that you keep a copy of the things that matter most to you.",
        ],
    },
    {
        heading: "Ending Your Account",
        paragraphs: [
            "You can stop using Atlas at any time and delete your account from your profile page. When an account is deleted, the pages and links connected to it are removed as well, and this cannot be undone.",
            "We may suspend an account that breaks these terms.",
        ],
    },
    {
        heading: "Disclaimer and Liability",
        paragraphs: [
            "Atlas is provided as it is, without warranties of any kind. To the extent the law allows, Atlas Media is not responsible for any loss that comes from using, or not being able to use, the service.",
        ],
    },
    {
        heading: "Changes to These Terms",
        paragraphs: [
            "We may update these terms from time to time. When we make significant changes, the new version will be made available in the application. If you keep using Atlas after a change, it means you accept the new terms.",
        ],
    },
];

function TermsOfServicePage() {
    return (
        <LegalPage
            title="Terms of Service"
            intro="The rules for using Atlas, written to be read. Here is what you can expect from us, and what we expect from you."
            updated="December 2026"
            sections={SECTIONS}
            contactText="If you have questions about these terms, please contact the Atlas team."
        />
    );
}

export default TermsOfServicePage;
