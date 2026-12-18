// ===== IMPORTS =====
import "./YourPage.css";
import profilePic from "../../assets/img.png";
import { useFetch } from "../../hooks/useFetch.js";
import { getCurrentUser } from "../../api/CurrentUser.js";
import { Link } from "react-router-dom";
import DetailLayout from "../../components/DetailLayout/DetailLayout.jsx";
import DetailBox from "../../components/DetailBox/DetailBox.jsx";
import { timeAgo } from "../../utils/dates.js";
import { getAll } from "../../api/resources.js";

// ===== CONSTANTS =====

// Example data until the API has these fields
const mockUser = {
  id: 1,
  name: "Andreas Jensen",
  email: "andreas@example.dk",

  // Fields that do not exist in the API yet
  birthDate: "1997-09-15",
  residence: "Copenhagen, Denmark",
  education: "Computer science, 3rd semester",
  intro:
    "Andreas (født 14. maj 1997 i Aarhus) er en dansk softwareudvikler og digital designer, der er kendt for sit arbejde med brugergrænseflader og moderne webteknologier.Han voksede op i Østjylland og fattede tidligt interesse for programmering og grafisk design. Efter at have afsluttet sin uddannelse inden for webudvikling i 2020 har Andres arbejdet på en række digitale projekter med fokus på brugervenlighed og interaktive applikationer. I fritiden engagerer han sig i open source-fællesskaber samt teknologi- og designformidling.",
  profileImage: null,
  updatedAt: "2026-11-24",
};

function YourPage() {

  // ===== DATA =====
  const { data: user, loading: userLoading, error: userError } = useFetch(getCurrentUser);
  const { data: chapters, loading: chaptersLoading, error: chaptersError } = useFetch(() => getAll("/chapters"), []);

  // ===== DERIVED VALUES =====
  const name = user?.name ?? mockUser.name;
  const chaptersByDate = [...chapters].sort((a, b) => new Date(a.startDate) - new Date(b.startDate));

  // ===== RENDER =====
  if (userLoading || chaptersLoading) return <p>Loading…</p>;
  if (userError || chaptersError) return <p role="alert">{userError || chaptersError}</p>;

  return (
    <DetailLayout
      title={name}
      subtitle={"Your page • Last edited " + timeAgo(mockUser.updatedAt)}
      id={mockUser.id}
      aside={
        <DetailBox
          name={name}
          image={mockUser.profileImage || profilePic}
          rows={[
            { label: "BORN", value: mockUser.birthDate },
            { label: "RESIDENCE", value: mockUser.residence },
            { label: "EDUCATION", value: mockUser.education },
          ]}
        >
          <h2 className="all-chapters-box-label">ALL CHAPTERS</h2>
          <div className="all-chapters-section">
            {chapters.map((chapter) => (
              <section key={chapter.id}>
                <Link to={`/detail/chapter/${chapter.id}`} className="all-chapters-box-info">• {chapter.title}</Link>
              </section>
            ))}
          </div>
        </DetailBox>
      }
    >
      <div className="your-page-main-content">
        <p>{mockUser.intro}</p>

        {chaptersByDate.map((chapter) => (
          <section key={chapter.id}>
            <h2>
              <Link to={`/detail/chapter/${chapter.id}`}>{chapter.title}</Link>
            </h2>
            <p>{chapter.content}</p>
          </section>
        ))}
      </div>
    </DetailLayout>
  );
}

export default YourPage;
