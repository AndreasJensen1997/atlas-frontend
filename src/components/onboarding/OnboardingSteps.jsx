// ===== IMPORTS =====
import {
    ChaptersEarlyLife, ChaptersCollege, ChaptersFamily,
    StoriesBackpacking, StoriesBreakup, StoriesInternship,
    MemoriesCamping, MemoriesNewMember, MemoriesWedding,
    ArtifactsAlbum, ArtifactsRecipe, ArtifactsGift,
} from "./OnboardingIcons.jsx";

// ===== CONSTANTS =====

// All the text of the tutorial. tutorialProgress 1 = STEPS[0], 2 = STEPS[1], and so on.
// Step 0 (account created) and the last step are handled by the page.

export const TOTAL_STEPS = 7; // the steps the progress tracker counts
export const LAST_STEP = 8; // the "Your Atlas awaits" screen

export const CONCEPTS = ["chapter", "story", "memory", "artifact"];

// Same palette as the placeholders on the overview cards
const COLORS = ["#c9a99a", "#7f9a96", "#b9876a"];

// ===== STEPS =====
export const STEPS = [
    {
        id: "welcome",
        label: "Welcome",
    },
    {
        id: "intro",
        label: "What is Atlas?",
        title: "What is Atlas?",
        lead: "Atlas is a personal time capsule for your life.",
        points: [
            { title: "Document", text: "Write down your chapters and preserve your memories." },
            { title: "Connect", text: "Link them to the people, places, and things that shaped your story." },
            { title: "Share", text: "Show the parts of your life you choose to the people who matter to you." },
        ],
        closing: "And let your story live on.",
    },
    {
        id: "chapters",
        label: "Chapters",
        concept: "chapter",
        title: "Chapters",
        description: "A chapter symbolises a period of time in your life that spans many years.",
        examples: [
            {
                id: "early", label: "Early life", Icon: ChaptersEarlyLife, color: COLORS[0],
                preview: { title: "Early life", meta: "1997 – 2008", text: "Growing up, first friends, and the places that felt like the whole world." }
            },
            {
                id: "college", label: "College", Icon: ChaptersCollege, color: COLORS[1],
                preview: { title: "College", meta: "2016 – 2020", text: "Moving out, late nights, and the people I met along the way." }
            },
            {
                id: "family", label: "Starting a family", Icon: ChaptersFamily, color: COLORS[2],
                preview: { title: "Starting a family", meta: "2022 – present", text: "The years where everything changed, in the best way." }
            },
        ],
    },
    {
        id: "stories",
        label: "Stories",
        concept: "story",
        title: "Stories",
        description: "A story is a period of your life, typically spanning from a couple of days or weeks to several months.",
        examples: [
            {
                id: "asia", label: "Backpacking in Asia", Icon: StoriesBackpacking, color: COLORS[0],
                preview: { title: "Backpacking in Asia", meta: "March – June 2019", text: "Three months, one backpack, and more wrong turns than I can count." }
            },
            {
                id: "breakup", label: "First breakup", Icon: StoriesBreakup, color: COLORS[1],
                preview: { title: "First breakup", meta: "Autumn 2018", text: "A hard few months that taught me more than I wanted to learn." }
            },
            {
                id: "internship", label: "Internship at work", Icon: StoriesInternship, color: COLORS[2],
                preview: { title: "Internship at work", meta: "January – March 2021", text: "My first real job, and the first time I felt like I belonged." }
            },
        ],
    },
    {
        id: "memories",
        label: "Memories",
        concept: "memory",
        title: "Memories",
        description: "A memory represents a moment in time you wish to eternalise. A short moment you never want to forget.",
        examples: [
            {
                id: "tahoe", label: "Camping at Lake Tahoe", Icon: MemoriesCamping, color: COLORS[0],
                preview: { title: "Camping at Lake Tahoe", meta: "14 August 2019", text: "The fire, the stars, and the quiet after everyone fell asleep." }
            },
            {
                id: "newmember", label: "Picking up our newest family member", Icon: MemoriesNewMember, color: COLORS[1],
                preview: { title: "Picking up our newest family member", meta: "2 March 2023", text: "The car ride home, and the very first night." }
            },
            {
                id: "wedding", label: "Wedding night", Icon: MemoriesWedding, color: COLORS[2],
                preview: { title: "Wedding night", meta: "12 June 2021", text: "The dance floor, the speeches, and a day I will never forget." }
            },
        ],
    },
    {
        id: "artifacts",
        label: "Artifacts",
        concept: "artifact",
        title: "Artifacts",
        description: "An artifact is an object that carries a piece of your story: something you can hold, play, or point to.",
        examples: [
            {
                id: "album", label: "An album that means a lot to you", Icon: ArtifactsAlbum, color: COLORS[0],
                preview: { title: "The album from that summer", meta: "Artifact · Music", text: "Every song is tied to a place and a person." }
            },
            {
                id: "recipe", label: "A recipe handed down for generations", Icon: ArtifactsRecipe, color: COLORS[1],
                preview: { title: "Grandma's apple cake", meta: "Artifact · Recipe", text: "Written in her handwriting, and still the best one." }
            },
            {
                id: "gift", label: "A special gift", Icon: ArtifactsGift, color: COLORS[2],
                preview: { title: "The watch from Dad", meta: "Artifact · Gift", text: "Given on the day I finished school." }
            },
        ],
    },
        {
        id: "mentions",
        label: "Mentions",
        title: "Mentions",
        description: "Link the words in your text to other pages, so everything in your Atlas is connected.",
    },
    {
        id: "complete",
        label: "All set",
    },
    {
        id: "complete",
        label: "All set",
    },
];
