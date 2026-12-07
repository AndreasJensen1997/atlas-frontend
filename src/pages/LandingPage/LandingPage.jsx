import "./LandingPage.css";
import { useEffect, useRef } from "react";
import { Link, Navigate } from "react-router-dom";
import PageTransition from "../../components/PageTransition/PageTransition.jsx";
import Footer from "../../components/footer/Footer.jsx";
import ThemeToggler from "../../components/toggleSwitches/themeToggler/ThemeToggler.jsx";


// ===== SMALL PIECES USED ONLY ON THIS PAGE =====

// Fades and lifts its content into view the first time it is scrolled to.
// `delay` (in ms) lets several pieces appear one after another.
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ "--delay": `${delay}ms` }}>
      {children}
    </div>
  );
}

// A feature card with a soft light that follows the mouse.
function FeatureCard({ feature, className = "" }) {
  function follow(event) {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
  }

  return (
    <div className={`landing-feature ${className}`} onMouseMove={follow}>
      <span className="landing-feature-icon" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d={feature.icon} fill="currentColor" />
        </svg>
      </span>
      <h3>{feature.title}</h3>
      <p>{feature.text}</p>
    </div>
  );
}

// A word in the demo text that links to another page. Hover or focus it to see where it points.
function Mention({ children, name, meta }) {
  return (
    <span className="landing-mention" tabIndex={0}>
      {children}
      <span className="landing-mention-card" role="tooltip">
        <strong>{name}</strong>
        <small>{meta}</small>
      </span>
    </span>
  );
}

// A picture of the app, drawn with HTML and CSS (no image files needed).
// It mirrors the real app: three floating cards on the left, cards on the right.
function AppPreview() {
  const chapters = [
    { title: "Early life", years: "1997 - 2005", color: "#c9a99a", letter: "E" },
    { title: "High school", years: "2005 - 2014", color: "#7f9a96", letter: "H" },
    { title: "College", years: "2014 - 2017", color: "#8fa27a", letter: "C" },
    { title: "Japan", years: "2022", color: "#8e9fb3", letter: "J" },
    { title: "Work", years: "2017 - now", color: "#b9876a", letter: "W" },
    { title: "Family", years: "1997 - now", color: "#b08a6e", letter: "F" },
    { title: "Travels", years: "2018 - 2024", color: "#7f9a96", letter: "T" },
    { title: "Home", years: "2020 - now", color: "#c9a99a", letter: "H" },
  ];

  

  return (
    <div className="landing-preview" role="img" aria-label="A preview of the Chapters page in Atlas">
      <div className="landing-preview-window" aria-hidden="true">
        <div className="landing-preview-nav">
          <div className="landing-preview-nav-card landing-preview-logo">
            <i /> Atlas
          </div>
          <div className="landing-preview-nav-card landing-preview-menu">
            <b className="landing-preview-link" />
            <b className="landing-preview-link landing-preview-link--active" />
            <b className="landing-preview-link" />
            <b className="landing-preview-link" />
            <b className="landing-preview-link" />
          </div>
          <div className="landing-preview-nav-card landing-preview-me">
            <i /> <span />
          </div>
        </div>

        <div className="landing-preview-main">
          <p className="landing-preview-title">Chapters</p>
          <p className="landing-preview-subtitle">The chapters that shape your life</p>
          <div className="landing-preview-cards">
            {chapters.map((chapter) => (
              <div key={chapter.title} className="landing-preview-card">
                <div style={{ "--c": chapter.color }}>
                  <span>{chapter.letter}</span>
                </div>
                <p>{chapter.title}</p>
                <small>{chapter.years}</small>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Two little notes that float around the picture */}
      <div className="landing-chip landing-chip--one" aria-hidden="true">
        <i /> Maya <small>Person</small>
      </div>
      <div className="landing-chip landing-chip--two" aria-hidden="true">
        <i /> Linked from 3 pages
      </div>
    </div>
  );
}


// ===== THE FEATURES =====
const features = [
  {
    title: "Chapters and stories",
    text: "Divide your life into chapters, and write the stories and memories that belong in them.",
    icon: "M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z",
  },
  {
    title: "People and places",
    text: "Give the people you love and the places you remember a page of their own.",
    icon: "M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z",
  },
  {
    title: "Artifacts",
    text: "Keep track of the objects that matter: a teddy bear, a record, a ring. Sort them in your own categories.",
    icon: "M12 2l-5.5 9h11L12 2zm0 3.84L13.93 9h-3.87L12 5.84zM17.5 13c-2.49 0-4.5 2.01-4.5 4.5s2.01 4.5 4.5 4.5 4.5-2.01 4.5-4.5-2.01-4.5-4.5-4.5zm0 7c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5zM3 21.5h8v-8H3v8zm2-6h4v4H5v-4z",
  },
  {
    title: "Time capsules",
    text: "Write a message to your future self. It stays sealed until the day you choose.",
    icon: "M6 2v6h.01L6 8.01 10 12l-4 4 .01.01H6V22h12v-5.99h-.01L18 16l-4-4 4-3.99-.01-.01H18V2H6zm10 14.5V20H8v-3.5l4-4 4 4zm-4-5l-4-4V4h8v3.5l-4 4z",
  },
  {
    title: "Writing prompts",
    text: "Stuck on a blank page? Generate a prompt that helps you remember something worth writing down.",
    icon: "M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7zm2.85 11.1l-.85.6V16h-4v-2.3l-.85-.6C7.8 12.16 7 10.63 7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.63-.8 3.16-2.15 4.1z",
  },
  {
    title: "Private by default",
    text: "Only you can see and change what you write. Nobody else can open your pages.",
    icon: "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z",
  },
];


// The kinds of pages, shown as a slowly moving line under the hero.
const PAGE_KINDS = ["Chapters", "Stories", "Memories", "Artifacts", "People", "Places", "Time capsules", "Writing prompts"];


// ===== THE PAGE =====
// `props` are the theme and sound settings from App, passed on to the theme switch.
function LandingPage(props) {
  // A visitor who is already logged in goes straight to the app.
  if (localStorage.getItem("token")) {
    return <Navigate to="/home" replace />;
  }

  return (
    <PageTransition>
      <div className="landing">

        {/* ===== TOP BAR: a floating pill ===== */}
        <header className="landing-header">
          <Link to="/" className="landing-brand">
            <span className="landing-brand-circle" />
            <span className="landing-brand-name">Atlas</span>
          </Link>

          <nav className="landing-nav" aria-label="Main">
            <a href="#how">How it works</a>
            <a href="#features">Features</a>
            <Link to="/faq">FAQ</Link>
            <Link to="/about">About</Link>
          </nav>

          <div className="landing-header-actions">
            <span className="landing-theme"><ThemeToggler {...props} /></span>
            <Link to="/login" className="landing-button landing-button--ghost">Log in</Link>
            <Link to="/register" className="landing-button landing-button--primary">Get started</Link>
          </div>
        </header>

        <main>

          {/* ===== HERO ===== */}
          <section className="landing-hero">
            <div className="landing-orb landing-orb--one" aria-hidden="true" />
            <div className="landing-orb landing-orb--two" aria-hidden="true" />

            <div className="landing-inner landing-hero-text">
              <p className="landing-pill">
                <span className="landing-pill-dot" /> A personal encyclopedia
              </p>
              <h1 className="landing-title">
                Your story, <em>in one place</em>
              </h1>
              <p className="landing-lead">
                Atlas is a private encyclopedia of your own life. Write about the people, places
                and moments that matter, and see how they connect.
              </p>
              <div className="landing-hero-buttons">
                <Link to="/register" className="landing-button landing-button--primary landing-button--large">
                  Get started
                </Link>
                <a href="#how" className="landing-button landing-button--secondary landing-button--large">
                  See how it works
                </a>
              </div>
              <p className="landing-note">Free to try. Your pages are only visible to you.</p>
            </div>

            <div className="landing-inner">
              <AppPreview />
            </div>
          </section>

          {/* ===== THE KINDS OF PAGES ===== */}
          <div className="landing-marquee" aria-hidden="true">
            <div className="landing-marquee-track">
              {[...PAGE_KINDS, ...PAGE_KINDS].map((kind, index) => (
                <span key={index}>{kind}</span>
              ))}
            </div>
          </div>

          {/* ===== HOW IT CONNECTS ===== */}
          <section id="how" className="landing-inner landing-section landing-how">
            <Reveal className="landing-how-text">
              <p className="landing-eyebrow">How it works</p>
              <h2 className="landing-heading">Pages that know about each other</h2>
              <p className="landing-lead landing-lead--left">
                A life is not a list. It is people, places and events that keep showing up in each
                other&apos;s stories. In Atlas, you link them together while you write.
              </p>

              <ol className="landing-steps">
                <li>
                  <span className="landing-step-number">1</span>
                  <div>
                    <h3>Write</h3>
                    <p>Add a chapter, a memory, a person or a place, in your own words.</p>
                  </div>
                </li>
                <li>
                  <span className="landing-step-number">2</span>
                  <div>
                    <h3>Link</h3>
                    <p>Highlight a piece of text and link it to another page.</p>
                  </div>
                </li>
                <li>
                  <span className="landing-step-number">3</span>
                  <div>
                    <h3>Explore</h3>
                    <p>Every page shows what links to it, so you can follow a thread through your life.</p>
                  </div>
                </li>
              </ol>
            </Reveal>

            {/* A small example of a linked page. Hover or focus the highlighted words. */}
            <Reveal className="landing-demo" delay={150}>
              <article className="landing-demo-page">
                <p className="landing-demo-label">Memory · Summer 2004</p>
                <h3>The raft</h3>
                <p>
                  The summer we built a raft out of old pallets. <Mention name="Maya Jensen" meta="Person · Sister">Maya</Mention> insisted
                  on being captain, and we sailed it across the pond behind <Mention name="Grandma's house" meta="Place · Aarhus">Grandma&apos;s house</Mention> until
                  it fell apart.
                </p>
              </article>

              <aside className="landing-demo-links">
                <p className="landing-demo-label">Linked from</p>
                <ul>
                  <li><span>Early life</span><small>Chapter</small></li>
                  <li><span>Maya&apos;s 10th birthday</span><small>Memory</small></li>
                  <li><span>Grandma&apos;s house</span><small>Place</small></li>
                </ul>
              </aside>
            </Reveal>
          </section>

          {/* ===== FEATURES ===== */}
          <section id="features" className="landing-inner landing-section">
            <Reveal>
              <p className="landing-eyebrow landing-centered">What you can do</p>
              <h2 className="landing-heading landing-centered">Everything has a place</h2>
            </Reveal>

            <div className="landing-features">
              {features.map((feature, index) => (
                <Reveal
                  key={feature.title}
                  className={`landing-feature-slot landing-feature-slot--${index + 1}`}
                  delay={(index % 3) * 90}
                >
                  <FeatureCard feature={feature} />
                </Reveal>
              ))}
            </div>
          </section>

          {/* ===== CALL TO ACTION ===== */}
          <section className="landing-inner landing-section">
            <Reveal>
              <div className="landing-cta">
                <h2>Start writing your atlas</h2>
                <p>Create an account in a minute. The first page is the hardest, and we will help you find it.</p>
                <div className="landing-hero-buttons landing-cta-buttons">
                  <Link to="/register" className="landing-button landing-button--primary landing-button--large">
                    Get started
                  </Link>
                  <Link to="/login" className="landing-button landing-button--on-dark landing-button--large">
                    I already have an account
                  </Link>
                </div>
              </div>
            </Reveal>
          </section>

        </main>

        <Footer />
      </div>
    </PageTransition>
  );
}

export default LandingPage;

