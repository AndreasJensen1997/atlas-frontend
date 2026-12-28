// All the releases of Atlas, newest first.
// To add a release: copy the top entry, put it above the others, and change it.
//
//   version  the version number
//   date     the day it went live, as "yyyy-mm-dd"
//   title    a short name for the release
//   changes  one line each. type is "new", "improved" or "fixed"

export const CHANGELOG = [
    {
        version: "0.9.0",
        date: "2026-12-27",
        title: "Your page, and the details",
        changes: [
            { type: "new", text: "Edit your profile and see it on Your page." },
            { type: "new", text: "Help center, Give feedback, Terms of service and Cookie policy pages." },
            { type: "new", text: "This changelog." },
            { type: "improved", text: "Small messages (toasts) now confirm what you did, with an icon and a countdown. Deleting is shown in red." },
            { type: "improved", text: "The info box on a page is more compact and sits side by side on wide screens." },
            { type: "improved", text: "Pop-ups adapt to long titles." },
        ],
    },
    {
        version: "0.8.0",
        date: "2026-12-21",
        title: "A better welcome",
        changes: [
            { type: "new", text: "Profile details: birthday, where you were born, where you live, education, occupation and a short text about you." },
            { type: "new", text: "A profile picture." },
            { type: "improved", text: "A new login page, with a way back to the start page." },
            { type: "improved", text: "A shorter introduction tour, with a new step that explains mentions." },
            { type: "improved", text: "The settings page works on phones." },
        ],
    },
    {
        version: "0.7.0",
        date: "2026-12-17",
        title: "Everything connected",
        changes: [
            { type: "new", text: "Mentions: link words in a text to other pages." },
            { type: "new", text: "\"Mentioned in\" on a page shows where else it is linked from." },
            { type: "new", text: "Artifacts have a category." },
            { type: "new", text: "Terms and conditions to read and accept when you sign up." },
            { type: "new", text: "A volume slider in the settings." },
            { type: "improved", text: "A sleeker search box." },
        ],
    },
    {
        version: "0.6.0",
        date: "2026-12-11",
        title: "Live, with pictures",
        changes: [
            { type: "new", text: "Atlas is live at atlas.andreasjensen.dk." },
            { type: "new", text: "A picture on every kind of page, with a full-screen view." },
            { type: "new", text: "Search for pages from the dashboard and the overview." },
            { type: "new", text: "Placeholders that pulse while pages are loading." },
            { type: "new", text: "One confirmation screen after you create, change or delete a page." },
            { type: "improved", text: "A new introduction tour that explains chapters, stories, memories and artifacts." },
            { type: "fixed", text: "Search results now match what you type." },
        ],
    },
    {
        version: "0.5.0",
        date: "2026-12-06",
        title: "New looks and new rooms",
        changes: [
            { type: "new", text: "Two modern themes, one of them a sleek glass look, each in light and dark." },
            { type: "new", text: "Reminisce, Fragments and Time capsules pages with a new design." },
            { type: "new", text: "A Zen garden." },
            { type: "improved", text: "Your page uses the same layout as every other page." },
        ],
    },
    {
        version: "0.4.0",
        date: "2026-11-26",
        title: "A face for the API",
        changes: [
            { type: "new", text: "The first web app, built in React and connected to the Atlas API." },
        ],
    },
    {
        version: "0.3.0",
        date: "2026-10-29",
        title: "Online and tested",
        changes: [
            { type: "new", text: "Atlas runs in Docker and updates itself on the server." },
            { type: "new", text: "A health check, so we can see that the service is running." },
            { type: "new", text: "A versioned API (v1), so later changes do not break older apps." },
            { type: "new", text: "Documentation with a diagram of the database and the architecture." },
            { type: "improved", text: "Clear status names on every answer from the API, and a bigger test suite." },
        ],
    },
    {
        version: "0.2.0",
        date: "2026-10-16",
        title: "Time capsules and live alerts",
        changes: [
            { type: "new", text: "Time capsules that unlock on a day you choose." },
            { type: "new", text: "Live notifications the moment a capsule opens." },
            { type: "improved", text: "Faster and more reliable checks for capsules that have unlocked." },
        ],
    },
    {
        version: "0.1.0",
        date: "2026-10-12",
        title: "Foundation",
        changes: [
            { type: "new", text: "Accounts with secure sign-in." },
            { type: "new", text: "Six kinds of pages: chapters, stories, memories, artifacts, people and places." },
            { type: "new", text: "A writing assistant, with a limit so it cannot be overused." },
            { type: "improved", text: "Subtitles on people and places, like every other page." },
        ],
    },
];
