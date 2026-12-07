import "./Dashboard.css";
import { use, useState } from "react";
import { Link } from "react-router-dom";
import { getAll } from "../../api/resources.js";
import { getCurrentUser } from "../../api/CurrentUser.js";
import formConfigs from "../../utils/formConfigs.js";
import { parseDate, timeAgo } from "../../utils/dates.js";
import { useFetch } from "../../hooks/useFetch.js";


// ===== THE SIX KINDS OF PAGES =====
const TYPES = [
  { key: "chapter", plural: "Chapters", singular: "Chapter" },
  { key: "story", plural: "Stories", singular: "Story" },
  { key: "memory", plural: "Memories", singular: "Memory" },
  { key: "artifact", plural: "Artifacts", singular: "Artifact" },
  { key: "person", plural: "People", singular: "Person" },
  { key: "place", plural: "Places", singular: "Place" },
];

// One request per type, all at the same time.
// The answer is a list of lists, in the same order as TYPES: [chapters, stories, ...]
function getEverything() {
  return Promise.all(TYPES.map((type) => getAll(formConfigs[type.key].apiPath)));
}


// ===== ICONS (same grey as the rest of the app) =====
// Each icon is one path in its own coordinate box (viewBox).
const ICONS = {
  chapter: { viewBox: "0 0 24 24", d: "M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z" },
  story: { viewBox: "0 0 24 24", d: "M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z" },
  memory: { viewBox: "0 0 24 24", d: "M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2z" },
  artifact: { viewBox: "0 0 24 24", d: "M12 2l-5.5 9h11L12 2zm0 3.84L13.93 9h-3.87L12 5.84zM17.5 13c-2.49 0-4.5 2.01-4.5 4.5s2.01 4.5 4.5 4.5 4.5-2.01 4.5-4.5-2.01-4.5-4.5-4.5zm0 7c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5zM3 21.5h8v-8H3v8zm2-6h4v4H5v-4z" },
  person: { viewBox: "0 0 20 20", d: "M3 6C3 4.06562 4.56562 2.5 6.5 2.5C8.43437 2.5 10 4.06562 10 6C10 7.93437 8.43437 9.5 6.5 9.5C4.56562 9.5 3 7.93437 3 6ZM1 16.5C1 13.4625 3.4625 11 6.5 11C9.5375 11 12 13.4625 12 16.5V16.6875C12 17.4125 11.4125 18 10.6875 18H2.3125C1.5875 18 1 17.4125 1 16.6875V16.5ZM14.5 4C16.1562 4 17.5 5.34375 17.5 7C17.5 8.65625 16.1562 10 14.5 10C12.8438 10 11.5 8.65625 11.5 7C11.5 5.34375 12.8438 4 14.5 4ZM14.5 11.5C16.9844 11.5 19 13.5156 19 16V16.7C19 17.4188 18.4188 18 17.7 18H13.175C13.3813 17.6094 13.5 17.1625 13.5 16.6875V16.5C13.5 14.8906 12.9563 13.4094 12.0469 12.2281C12.7531 11.7687 13.5969 11.5 14.5 11.5Z" },
  place: { viewBox: "0 0 14 20", evenodd: true, d: "M2.30819e-07 6.99821C0.000344624 5.65652 0.386267 4.34319 1.11182 3.2146C1.83737 2.08601 2.87197 1.18971 4.09245 0.632419C5.31292 0.0751278 6.66785 -0.119674 7.99589 0.0712092C9.32393 0.262092 10.5691 0.830616 11.5833 1.70909C12.5974 2.58756 13.3377 3.73897 13.716 5.02622C14.0943 6.31347 14.0947 7.68233 13.7171 8.9698C13.3396 10.2573 12.6 11.4091 11.5864 12.2882C10.5728 13.1673 9.32793 13.7365 8 13.9282V18.9982C8 19.2634 7.89464 19.5178 7.70711 19.7053C7.51957 19.8929 7.26522 19.9982 7 19.9982C6.73478 19.9982 6.48043 19.8929 6.29289 19.7053C6.10536 19.5178 6 19.2634 6 18.9982V13.9282C4.3337 13.6877 2.8099 12.8547 1.70791 11.5819C0.605919 10.3091 -0.000431902 8.68178 2.30819e-07 6.99821ZM5.94 5.93821C6.22103 5.65682 6.60231 5.49856 7 5.49821C7.26522 5.49821 7.51957 5.39285 7.70711 5.20531C7.89464 5.01778 8 4.76342 8 4.49821C8 4.23299 7.89464 3.97864 7.70711 3.7911C7.51957 3.60356 7.26522 3.49821 7 3.49821C6.07174 3.49821 5.1815 3.86696 4.52513 4.52333C3.86875 5.17971 3.5 6.06995 3.5 6.99821C3.5 7.26342 3.60536 7.51778 3.79289 7.70531C3.98043 7.89285 4.23478 7.99821 4.5 7.99821C4.76522 7.99821 5.01957 7.89285 5.20711 7.70531C5.39464 7.51778 5.5 7.26342 5.5 6.99821C5.5 6.60021 5.658 6.21821 5.94 5.93821Z" },
  add: { viewBox: "0 0 24 24", d: "M18 12.998H13V17.998C13 18.2633 12.8946 18.5176 12.7071 18.7052C12.5196 18.8927 12.2652 18.998 12 18.998C11.7348 18.998 11.4804 18.8927 11.2929 18.7052C11.1054 18.5176 11 18.2633 11 17.998V12.998H6C5.73478 12.998 5.48043 12.8927 5.29289 12.7052C5.10536 12.5176 5 12.2633 5 11.998C5 11.7328 5.10536 11.4785 5.29289 11.2909C5.48043 11.1034 5.73478 10.998 6 10.998H11V5.99805C11 5.73283 11.1054 5.47848 11.2929 5.29094C11.4804 5.1034 11.7348 4.99805 12 4.99805C12.2652 4.99805 12.5196 5.1034 12.7071 5.29094C12.8946 5.47848 13 5.73283 13 5.99805V10.998H18C18.2652 10.998 18.5196 11.1034 18.7071 11.2909C18.8946 11.4785 19 11.7328 19 11.998C19 12.2633 18.8946 12.5176 18.7071 12.7052C18.5196 12.8927 18.2652 12.998 18 12.998Z" },
  prompt: { viewBox: "0 0 24 24", d: "M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7zm2.85 11.1l-.85.6V16h-4v-2.3l-.85-.6C7.8 12.16 7 10.63 7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.63-.8 3.16-2.15 4.1z" },
  yourPage: { viewBox: "0 0 24 24", d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" },
  help: { viewBox: "0 0 24 24", d: "M14.6002 8.075C14.6002 7.35833 14.3629 6.78333 13.8882 6.35C13.4135 5.91667 12.7842 5.7 12.0002 5.7C11.5169 5.7 11.0795 5.80433 10.6882 6.013C10.2969 6.22167 9.95919 6.52567 9.67519 6.925C9.40852 7.30833 9.04586 7.52933 8.58719 7.588C8.12852 7.64667 7.73286 7.52567 7.40019 7.225C7.16686 7.00833 7.03786 6.74167 7.01319 6.425C6.98852 6.10833 7.06752 5.80833 7.25019 5.525C7.78352 4.725 8.46286 4.10433 9.28819 3.663C10.1135 3.22167 11.0175 3.00067 12.0002 3C13.6169 3 14.9295 3.45833 15.9382 4.375C16.9469 5.29167 17.4509 6.49167 17.4502 7.975C17.4502 8.725 17.2919 9.4 16.9752 10C16.6585 10.6 16.0752 11.3083 15.2252 12.125C14.6085 12.7083 14.1919 13.1627 13.9752 13.488C13.7585 13.8133 13.6169 14.184 13.5502 14.6C13.4835 15 13.3125 15.3333 13.0372 15.6C12.7619 15.8667 12.4329 16 12.0502 16C11.6675 16 11.3385 15.871 11.0632 15.613C10.7879 15.355 10.6502 15.034 10.6502 14.65C10.6502 14 10.7919 13.4043 11.0752 12.863C11.3585 12.3217 11.8335 11.7507 12.5002 11.15C13.3502 10.4 13.9129 9.821 14.1882 9.413C14.4635 9.005 14.6009 8.559 14.6002 8.075ZM12.0002 22C11.4502 22 10.9795 21.8043 10.5882 21.413C10.1969 21.0217 10.0009 20.5507 10.0002 20C9.99952 19.4493 10.1955 18.9787 10.5882 18.588C10.9809 18.1973 11.4515 18.0013 12.0002 18C12.5489 17.9987 13.0199 18.1947 13.4132 18.588C13.8065 18.9813 14.0022 19.452 14.0002 20C13.9982 20.548 13.8025 21.019 13.4132 21.413C13.0239 21.807 12.5529 22.0027 12.0002 22Z" },
  calendar: { viewBox: "0 0 24 24", evenodd: true, d: "M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7zm12 18H5V9h14v11z" },
  streak: { viewBox: "0 0 24 24", d: "M13 2 4 14h6l-1 8 9-12h-6z" },
  words: { viewBox: "0 0 24 24", d: "M4 6h16v2H4zM4 11h16v2H4zM4 16h10v2H4z" },
};

function Icon({ name }) {
  const icon = ICONS[name];
  return (
    <svg className="bento-icon" width="26" height="26" viewBox={icon.viewBox} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d={icon.d} fill="currentColor" fillRule={icon.evenodd ? "evenodd" : undefined} clipRule={icon.evenodd ? "evenodd" : undefined} />
    </svg>
  );
}

// ===== SMALL HELPERS =====

function lastChanged(item) {
  return item.updatedAt ?? item.createdAt ?? null;
}


function byNewest(a, b) {
  const dateA = lastChanged(a);
  const dateB = lastChanged(b);
  if (!dateA && !dateB) return 0;
  if (!dateA) return 1;
  if (!dateB) return -1;
  return parseDate(dateB) - parseDate(dateA);
}

function excerpt(text, max = 180) {
  if (!text) return "";
  return text.length > max ? text.slice(0, max).trimEnd() + "…" : text;
}


// ===== NUMBERS FOR THE THREE SMALL FEATURES =====
function countWords(text) {
  if (!text) return 0;
  return text.trim().split(/\s+/).filter(Boolean).length;
}

// A Date -> "2026-12-4". Used to compare days with each other.
function keyOf(date) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function writingStreak(items, today = new Date()) {
  const days = new Set();
  items.forEach((item) => {
    if (item.createdAt) days.add(keyOf(parseDate(item.createdAt)));
    if (item.updatedAt) days.add(keyOf(parseDate(item.updatedAt)));
  });

  const day = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  // Nothing written today yet? Then the streak is still alive until midnight: start from yesterday.
  if (!days.has(keyOf(day))) day.setDate(day.getDate() - 1);

  let streak = 0;
  while (days.has(keyOf(day))) {
    streak++;
    day.setDate(day.getDate() - 1);
  }
  return streak;
}

function onThisDay(items, today = new Date()) {
  const matches = items.filter((item) => {
    if (!item.createdAt) return false;
    const created = parseDate(item.createdAt);
    return (
      created.getMonth() === today.getMonth() &&
      created.getDate() === today.getDate() &&
      created.getFullYear() < today.getFullYear()
    );
  });
  matches.sort((a, b) => parseDate(a.createdAt) - parseDate(b.createdAt));
  return matches[0] ?? null;
}


function Dashboard() {
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  // A random number between 0 and 1. 
  const [seed, setSeed] = useState(() => Math.random());

  const { data: user } = useFetch(getCurrentUser, null);
  const { data: everything, loading, error } = useFetch(getEverything, null);

  // Put all six lists together into one list of pages, and remember which kind each one is.
  const items = everything
    ? everything.flatMap((list, index) =>
      list.map((item) => ({
        ...item,
        type: TYPES[index].key,
        typeLabel: TYPES[index].singular,
        title: item.title ?? item.name,
      }))
    )
    : [];



  const memoryFromThisDay = onThisDay(items);
  const yearsAgo = memoryFromThisDay ? new Date().getFullYear() - parseDate(memoryFromThisDay.createdAt).getFullYear() : 0;
  const streak = writingStreak(items);
  const totalWords = items.reduce((sum, item) => sum + countWords(item.content), 0);
  const recent = [...items].sort(byNewest).slice(0, 5);
  const featured = items.length > 0 ? items[Math.floor(seed * items.length)] : null;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const results = query.trim()
    ? items.filter((item) =>
      item.title.toLowerCase().includes(query.trim().toLowerCase())
    )
    : [];




  return (
    <div className="dashboard">

      {/* ===== HEADER ===== */}
      <div className="dashboard-header">
        <h1 className="dashboard-greeting">Welcome back{user ? `, ${user.name}` : ""}</h1>

        <div className="notification-anchor">
          <div
            className={`notification-box ${notificationsOpen ? "notification-box--open" : ""}` } onBlur={() => setNotificationsOpen((prev) => !prev)}
          >
            <button className="notification-button" onClick={() => setNotificationsOpen((prev) => !prev)}>
              {!notificationsOpen ? (
                <svg
                  className="notification-svg"
                  xmlns="http://www.w3.org/2000/svg"
                  width="43"
                  height="43"
                  viewBox="0 0 43 43"
                  fill="none"
                >
                  <path
                    className="notification-box-path"
                    d="M8.95833 37.625C7.97292 37.625 7.12964 37.2744 6.4285 36.5733C5.72736 35.8722 5.37619 35.0283 5.375 34.0417V8.95833C5.375 7.97292 5.72617 7.12964 6.4285 6.4285C7.13083 5.72736 7.97411 5.37619 8.95833 5.375H34.0417C35.0271 5.375 35.871 5.72617 36.5733 6.4285C37.2756 7.13083 37.6262 7.97411 37.625 8.95833V34.0417C37.625 35.0271 37.2744 35.871 36.5733 36.5733C35.8722 37.2756 35.0283 37.6262 34.0417 37.625H8.95833ZM24.5906 27.6813C25.5163 27.0243 26.1583 26.1583 26.5167 25.0833H34.0417V8.95833H8.95833V25.0833H16.4833C16.8417 26.1583 17.4837 27.0243 18.4094 27.6813C19.3351 28.3382 20.3653 28.6667 21.5 28.6667C22.6347 28.6667 23.6649 28.3382 24.5906 27.6813ZM12.5417 21.9479H30.4583V18.3646H12.5417V21.9479ZM12.5417 15.6771H30.4583V12.0938H12.5417V15.6771Z"
                    fill="#B17B53"
                  />
                  <circle cx="34.8094" cy="8.19048" r="5.46032" fill="#FF5E5E" />
                </svg>
              ) : (
                <svg
                  className="notification-svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M13 13L7 7M7 7L1 1M7 7L13 1M7 7L1 13"
                    stroke="#AA9A87"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>

            <div className="notification-content">
              <h3 >Notifications</h3>

              <div className="notification-divider">
                <span className="notification-divider-line" />
              </div>

              <div className="notification-item">
                <p>New memory added</p>
              </div>

              <div className="notification-divider">
                <span className="notification-divider-line" />
              </div>

              <div className="notification-item">
                <p>Your chapter was updated</p>
              </div>
              <div className="notification-divider">
                <span className="notification-divider-line" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="dashboard-introduction">
        Atlas is your personal encyclopedia—write about people, places, and
        moments, and see how they are connected
      </p>

      {/* ===== SEARCH (not connected yet) ===== */}
      <label className="dashboard-search-bar">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path
            d="M7.00016 12.6666C10.1298 12.6666 12.6668 10.1296 12.6668 6.99998C12.6668 3.87031 10.1298 1.33331 7.00016 1.33331C3.8705 1.33331 1.3335 3.87031 1.3335 6.99998C1.3335 10.1296 3.8705 12.6666 7.00016 12.6666Z"
            stroke="#AA9A87"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M8.88559 4.781C8.63818 4.53309 8.34424 4.33647 8.02064 4.20245C7.69705 4.06842 7.35017 3.99963 6.99992 4C6.64967 3.99963 6.3028 4.06842 5.9792 4.20245C5.65561 4.33647 5.36167 4.53309 5.11426 4.781M11.0739 11.074L13.9023 13.9023"
            stroke="#AA9A87"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="search-anchor">
          <input
            value={query}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
            onFocus={() => setOpen(true)}
            onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
            placeholder="Search..."
            className="dashboard-search-input"
          />

          {open && results.length > 0 && (
            <ul className="search-popup">
              {results.slice(0, 8).map((item) => (
                <li key={`${item.type}-${item.id}`}>
                  <Link to={`/detail/${item.type}/${item.id}`} className="search-popup-item">
                    <span className="search-popup-title">{item.title}</span>
                    <span className="search-popup-type">{item.typeLabel}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </label>


      {/* ===== THE BENTO GRID: boxes of different sizes ===== */}
      <div className="bento">



        {/* ----- A NEW USER WITH NOTHING YET ----- */}
        {!loading && !error && items.length === 0 && (
          <section className="dashboard-empty">
            <h2>Your atlas is empty</h2>
            <p>Every atlas starts with a single page. Pick something small:</p>
            <div className="dashboard-empty-links">
              <Link to="/create/chapter" className="dashboard-button dashboard-button--primary">Write your first chapter</Link>
              <Link to="/create/person" className="dashboard-button dashboard-button--secondary">Add someone who matters</Link>
              <Link to="/create/place" className="dashboard-button dashboard-button--secondary">Add a place you remember</Link>
            </div>
          </section>
        )}


        {/* ----- HOW MUCH YOU HAVE: six small boxes ----- */}
        {!loading && !error && items.length > 0 && (
          <>
            {TYPES.map((type, index) => (
              <Link key={type.key} to={formConfigs[type.key].listPath} className="bento-tile bento-small stat-card">
                <div className="bento-icon-row">
                  <Icon name={type.key} />
                  <span className="bento-title stat-number">{everything[index].length}</span>
                </div>
                <p className="bento-description stat-label">{type.plural}</p>
              </Link>
            ))}
            {/* ----- QUICK ADD (the dark box) ----- */}
            <section className="bento-tile bento-dark">
              <div className="bento-dark-text">
                <div className="bento-icon-row">
                  <Icon name="add" />
                  <h2 className="bento-title bento-title--dark">Add to your atlas</h2>
                </div>
                <p className="bento-description bento-description--dark">Start a new page</p>
              </div>
              <div className="quick-add">
                {TYPES.map((type) => (
                  <Link key={type.key} to={`/create/${type.key}`} className="quick-add-button">
                    + {type.singular}
                  </Link>
                ))}
              </div>
            </section>

            {/* ----- WHILE LOADING, AND IF SOMETHING GOES WRONG ----- */}
            {loading && <p className="dashboard-message">Loading your atlas…</p>}
            {error && <p className="dashboard-message" role="alert">{error}</p>}

            {/* ----- CONTINUE WRITING (the big box) ----- */}
            <section className="bento-tile bento-hero">
              <h2 className="bento-label">CONTINUE WRITING</h2>
              <ul className="recent-list">
                {recent.map((item) => (
                  <li key={`${item.type}-${item.id}`}>
                    <Link to={`/detail/${item.type}/${item.id}`} className="recent-link">
                      <span className="recent-title">{item.title}</span>
                      <span className="recent-meta">
                        {item.typeLabel}
                        {lastChanged(item) && ` · ${timeAgo(lastChanged(item))}`}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {/* ----- FROM YOUR ATLAS (a random page) ----- */}
            <section className="bento-tile bento-side featured">
              <h2 className="bento-label">FROM YOUR ATLAS</h2>
              <p className="featured-type">{featured.typeLabel}</p>
              <h3 className="featured-title">{featured.title}</h3>
              {featured.content && <p className="featured-excerpt">{excerpt(featured.content)}</p>}
              <div className="featured-actions">
                <Link to={`/detail/${featured.type}/${featured.id}`} className="dashboard-button dashboard-button--primary">
                  Open
                </Link>
                {items.length > 1 && (
                  <button type="button" className="dashboard-button dashboard-button--secondary" onClick={() => setSeed(Math.random())}>
                    Another
                  </button>
                )}
              </div>
            </section>

            {/* ----- ON THIS DAY ----- */}
            <section className="bento-tile bento-wide">
              <div className="bento-icon-row">
                <Icon name="calendar" />
                <h2 className="bento-label bento-label--inline">ON THIS DAY</h2>
              </div>
              {memoryFromThisDay ? (
                <>
                  <Link to={`/detail/${memoryFromThisDay.type}/${memoryFromThisDay.id}`} className="onthisday-link">
                    <span className="onthisday-title">{memoryFromThisDay.title}</span>
                  </Link>
                  <p className="bento-description">
                    {yearsAgo} {yearsAgo === 1 ? "year" : "years"} ago you wrote this {memoryFromThisDay.typeLabel.toLowerCase()}
                  </p>
                </>
              ) : (
                <p className="bento-description">
                  Nothing from this day in earlier years yet. Keep writing, and in a year you can look back at today.
                </p>
              )}
            </section>

            {/* ----- WRITING STREAK ----- */}
            <section className="bento-tile bento-quarter">
              <div className="bento-icon-row">
                <Icon name="streak" />
                <span className="bento-title stat-number">{streak}</span>
              </div>
              <p className="bento-description">
                {streak === 0 ? "Write something today to start a streak" : streak === 1 ? "day of writing in a row" : "days of writing in a row"}
              </p>
            </section>

            {/* ----- WORDS WRITTEN ----- */}
            <section className="bento-tile bento-quarter">
              <div className="bento-icon-row">
                <Icon name="words" />
                <span className="bento-title stat-number">{totalWords.toLocaleString("en-US")}</span>
              </div>
              <p className="bento-description">{totalWords === 1 ? "word" : "words"} across {items.length} {items.length === 1 ? "page" : "pages"}</p>
            </section>



          </>
        )}

        {/* ----- SHORTCUTS: three medium boxes ----- */}
        <Link to="/mpg" className="bento-tile bento-medium">
          <div className="bento-icon-row">
            <Icon name="prompt" />
            <h2 className="bento-title">Writing prompt</h2>
          </div>
          <p className="bento-description">Stuck on a blank page? Get a prompt to spark your next page</p>
        </Link>

        <Link to="/your-page" className="bento-tile bento-medium">
          <div className="bento-icon-row">
            <Icon name="yourPage" />
            <h2 className="bento-title">Your page</h2>
          </div>
          <p className="bento-description">The story you've been building</p>
        </Link>

        <Link to="/how-it-works" className="bento-tile bento-medium">
          <div className="bento-icon-row">
            <Icon name="help" />
            <h2 className="bento-title">How Atlas works</h2>
          </div>
          <p className="bento-description">See how chapters, stories, memories and connections work together</p>
        </Link>

      </div>

    </div>
  );
}

export default Dashboard;