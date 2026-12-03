// ===== IMPORTS =====
import "./YourPage.css";
import profilePic from "../../assets/img.png";
import PageTransition from "../../components/PageTransition/PageTransition.jsx";
import PopUp from "../../components/popUp/PopUp.jsx";

import { useFetch } from "../../hooks/useFetch.js"; // din egen hook
import { getCurrentUser } from "../../api/CurrentUser.js";
import { getChapters } from "../../api/Chapters.js";
import { Link } from "react-router-dom";




const mockUser = {
  id: 1,
  name: "Andreas Jensen",
  email: "andreas@example.dk",
  role: "USER",

  // Fields that do not exist in the API yet
  birthDate: "1997-09-15",
  residence: "Copenhagen, Denmark",
  education: "Computer science, 3rd semester",
  intro:
    "Andreas (født 14. maj 1997 i Aarhus) er en dansk softwareudvikler og digital designer, der er kendt for sit arbejde med brugergrænseflader og moderne webteknologier.Han voksede op i Østjylland og fattede tidligt interesse for programmering og grafisk design. Efter at have afsluttet sin uddannelse inden for webudvikling i 2020 har Andres arbejdet på en række digitale projekter med fokus på brugervenlighed og interaktive applikationer. I fritiden engagerer han sig i open source-fællesskaber samt teknologi- og designformidling.",
  profileImage: null,
  updatedAt: "2026-11-24",
};

// ===== COMPONENT =====
function YourPage() {
  const {
    data: user,
    loading: userLoading,
    error: userError,
  } = useFetch(getCurrentUser);
  const {
    data: chapters,
    loading: chaptersLoading,
    error: chaptersError,
  } = useFetch(getChapters, []);

  // 2. Handle loading and error BEFORE using currentUser.
  //    (These must come after all hooks, never before them.)
  if (userLoading || chaptersLoading) return <p>Loading…</p>;
  if (userError || chaptersError)
    return <p role="alert">{userError || chaptersError}</p>;

  // ===== RENDER =====
  return (
    <>
      <PageTransition>
        <div className="your-page-grid">
          <div className="header-and-content">
            <div className="your-page-header-container">
              <div className="profile-header-and-edit-button-container">
                <h1 className="your-page-title">{mockUser.name}</h1>
                <PopUp
                  title={"Are you sure?"}
                  text="This action cannot be undone"
                >
                  <a className="profile-edit-button">Edit</a>
                </PopUp>
              </div>
              <p className="your-page-introduction">
                Your page · Last edited {mockUser.updatedAt}
              </p>
            </div>
            <div className="your-page-divider">
              <span className="your-page-divider-line" />
            </div>

            <div className="your-page-main-content">
              <p>{mockUser.intro}</p>

              {[...chapters]
                .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
                .map((chapter) => (
                  <section key={chapter.id}>
                    <h2>
                      <Link to={`/detail/chapter/${chapter.id}`}>{chapter.title}</Link>
                    </h2>
                    <p>{chapter.content}</p>
                  </section>
                ))}
            </div>
          </div>

          <div className="profile-box">
            <img className="profile-pic" src={profilePic} />

            <div className="profile-info">
              <h1 className="profile-name">{mockUser.name}</h1>

              <h2 className="profile-box-label">BORN</h2>
              <hp className="profile-box-info">{mockUser.birthDate}</hp>

              <h2 className="profile-box-label">RESIDENCE</h2>
              <hp className="profile-box-info">{mockUser.residence}</hp>

              <h2 className="profile-box-label">EDUCATION</h2>
              <hp className="profile-box-info">{mockUser.education}</hp>
              <div className="your-page-divider">
                <span className="your-page-divider-line" />
              </div>
              <h2 className="all-chapters-box-label">ALL CHAPTERS</h2>
              <div className="all-chapters-section">
                {chapters.map((chapters) => (
                  <section key={chapters.id}>
                    <Link to={`/detail/chapter/${chapters.id}`} className="all-chapters-box-info">• {chapters.title}</Link>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PageTransition>
    </>
  );
}

export default YourPage;
