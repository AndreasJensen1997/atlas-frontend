// ===== IMPORTS =====
import "./YourPage.css";
import { useFetch } from "../../hooks/useFetch.js";
import { getCurrentUser } from "../../api/CurrentUser.js";
import { Link } from "react-router-dom";
import DetailLayout from "../../components/DetailLayout/DetailLayout.jsx";
import DetailBox from "../../components/DetailBox/DetailBox.jsx";
import { getAll } from "../../api/resources.js";
import { imageSrc } from "../../api/Client.js";
import { DetailSkeleton } from "../../components/Skeleton/SkeletonLayouts.jsx";


// ===== CONSTANTS =====

function YourPage() {

  // ===== DATA =====
  const { data: user, loading: userLoading, error: userError } = useFetch(getCurrentUser);
  const { data: chapters, loading: chaptersLoading, error: chaptersError } = useFetch(() => getAll("/chapters"), []);

  // ===== DERIVED VALUES =====

  const chaptersByDate = [...chapters].sort((a, b) => new Date(a.startDate) - new Date(b.startDate));



  // ===== HOOKS =====


  // ===== RENDER =====
  if (userLoading || chaptersLoading) {
    return <DetailSkeleton rows={5} lines={2} sections={3} listItems={4} />;
  }
  
  if (userError || chaptersError) return <p role="alert">{userError || chaptersError}</p>;


  const rows = [
    { label: "BIRTHDAY", value: user.birthDate },
    { label: "RESIDENCE", value: user.residence },
    { label: "EDUCATION", value: user.education },
    { label: "BORN AT", value: user.bornAt },
    { label: "OCCUPATION", value: user.occupation },
  ].filter((row) => row.value);

  return (
    <>
      <DetailLayout
        title={user.name}
        subtitle={"Your page • Last edited " /* + timeAgo(user.updatedAt)*/}
        id={user.id}
        pageType={"user"}
        aside={

          <DetailBox
            name={user.name}
            image={imageSrc(user.imageUrl)}
            rows={rows}

          >

            {rows.length === 0 && (
              <p className="detail-box-empty">
                Nothing here yet. Press Edit to add your birthday, where you live, and more.
              </p>
            )}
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
          <p className="bio">{user.bio}</p>

          {chaptersByDate.map((chapter) => (
            <section key={chapter.id}>
              <h2>
                <Link to={`/detail/chapter/${chapter.id}`}>{chapter.title}</Link>
              </h2>
              <p>{chapter.content}</p>
            </section>
          ))}
        </div>

        {/* ----- NO CHAPTERS ----- */}
        {chapters.length === 0 && (
          <section className="chapters-empty">
            <h2>Your atlas has no chapters yet</h2>
            <div className="chapters-empty-links">
              <Link to="/create/chapter" className="dashboard-button dashboard-button--primary">Write your first chapter</Link>
            </div>
          </section>
        )}
      </DetailLayout>


    </>
  );
}


export default YourPage;
