// ===== IMPORTS =====
import "./YourPage.css";
import profilePic from "../../assets/img.png";
import PageTransition from "../../components/PageTransition/PageTransition.jsx";
import PopUp from "../../components/popUp/PopUp.jsx";

import { useFetch } from "../../hooks/useFetch.js"; // din egen hook
import { getCurrentUser } from "../../api/CurrentUser.js";
import { getChapters } from "../../api/Chapters.js";
import { Link } from "react-router-dom";
import DetailLayout from "../../components/DetailLayout/DetailLayout.jsx";
import DetailBox from "../../components/DetailBox/DetailBox.jsx";
import { timeAgo } from "../../utils/dates.js";




const mockUser = {
  id: 1,
  name: "Andreas Jensen",
  email: "andreas@example.dk",
  role: "user",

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


  if (userLoading || chaptersLoading) return <p>Loading…</p>;
  if (userError || chaptersError)
    return <p role="alert">{userError || chaptersError}</p>;

  // ===== RENDER =====
  return (
    <>
      <PageTransition>
        <DetailLayout
          title={mockUser.name}
          subtitle={"Your page • Last edited " + timeAgo(mockUser.updatedAt)}
          id={mockUser.id}
          aside={
            <DetailBox
              name={mockUser.name}
              image={mockUser.profileImage || profilePic}
              rows={[
                { label: "BORN", value: mockUser.birthDate },
                { label: "RESIDENCE", value: mockUser.residence },
                { label: "EDUCATION", value: mockUser.education },
              ]}

            >

              <h2 className="all-chapters-box-label">ALL CHAPTERS</h2>
              <div className="all-chapters-section">
                {chapters.map((chapters) => (
                  <section key={chapters.id}>
                    <Link to={`/detail/chapter/${chapters.id}`} className="all-chapters-box-info">• {chapters.title}</Link>
                  </section>
                ))}
              </div>

            </DetailBox>
          }


        >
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



        </DetailLayout>


      </PageTransition >
    </>
  );
}

export default YourPage;
