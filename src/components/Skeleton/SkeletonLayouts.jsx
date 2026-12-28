// ===== IMPORTS =====
import "./SkeletonLayouts.css";
import  {Skeleton, SkeletonText } from "./Skeleton.jsx";
import DetailLayout from "../DetailLayout/DetailLayout.jsx";

// Each skeleton below uses the SAME classes as the real page it stands in for,
// so it gets the same size and nothing jumps when the data arrives.


// ===== DETAIL PAGE (also used by Your page) =====
//   rows       label/value pairs in the box        (a detail page: 3)
//   lines      lines of text in the main column    (a detail page: 6)
//   sections   chapter blocks (heading + text)     (Your page: 3)
//   listItems  lines in the "all chapters" list    (Your page: 4)
export function DetailSkeleton({ rows = 3, lines = 6, sections = 0, listItems = 0 }) {
  return (
    <DetailLayout
      title={<Skeleton width="min(22rem, 70%)" height="2.2rem" />}
      subtitle={<Skeleton width="min(14rem, 50%)" height="1rem" />}
      aside={
        <div className="detail-box" aria-hidden="true">
          <div className="skeleton-detail-picture">
            <Skeleton className="skeleton-fill" />
          </div>
          <div className="detail-box-info">
            <div className="skeleton-detail-name">
              <Skeleton width="60%" height="1.5rem" />
            </div>
            <div className="skeleton-detail-rows">
              {Array.from({ length: rows }).map((_, i) => (
                <div key={i} className="skeleton-detail-row">
                  <Skeleton width="45%" height="0.65rem" />
                  <Skeleton width="85%" height="0.9rem" />
                </div>
              ))}
            </div>

            {/* the list of chapters, under the rows */}
            {listItems > 0 && (
              <div className="skeleton-detail-list">
                <Skeleton width="40%" height="0.65rem" />
                {Array.from({ length: listItems }).map((_, i) => (
                  <Skeleton key={i} width={i % 2 ? "60%" : "75%"} height="0.85rem" />
                ))}
              </div>
            )}
          </div>
        </div>
      }
    >
      <SkeletonText lines={lines} />

      {/* chapter blocks: a heading and a few lines of text */}
      {Array.from({ length: sections }).map((_, i) => (
        <div key={i} className="skeleton-detail-section">
          <Skeleton width="min(14rem, 50%)" height="1.4rem" />
          <SkeletonText lines={3} />
        </div>
      ))}
    </DetailLayout>
  );
}


// ===== EDIT FORM =====
// Draws the same fields as the real form: single-line fields, then photo + description
export function FormSkeleton({ config }) {
  const singleLineFields = config.fields.filter((field) => field.type !== "textarea");
  const textareaFields = config.fields.filter((field) => field.type === "textarea");

  return (
    <div className="create-form-grid" aria-busy="true" aria-label="Loading">
      <div className="create-form-header">
        <Skeleton width="min(18rem, 80%)" height="2rem" />
        <Skeleton width="8rem" height="0.9rem" />
      </div>

      {singleLineFields.map((field) => (
        <div key={field.name} className="create-form-field create-form-field--narrow">
          <Skeleton width="5rem" height="0.7rem" />
          <Skeleton height="2.9rem" radius="0.5rem" />
        </div>
      ))}

      <div className="create-form-row">
        {config.hasImage && <Skeleton height="11rem" radius="0.5rem" />}
        {textareaFields.map((field) => (
          <div key={field.name} className="create-form-field">
            <Skeleton width="6rem" height="0.7rem" />
            <Skeleton height="11rem" radius="0.5rem" />
          </div>
        ))}
      </div>

      <div className="create-form-actions">
        <Skeleton width="6.5rem" height="2.8rem" radius="0.58rem" />
        <Skeleton width="6.5rem" height="2.8rem" radius="0.58rem" />
      </div>
    </div>
  );
}


// ===== DASHBOARD =====
// Goes inside <div className="bento">, in place of the real boxes
export function DashboardSkeleton() {
  return (
    <>
      {/* six small boxes: how much you have */}
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="bento-tile bento-small" aria-hidden="true">
          <div className="bento-icon-row">
            <Skeleton width="1.4rem" height="1.4rem" radius="50%" />
            <Skeleton width="2rem" height="1.4rem" />
          </div>
          <Skeleton width="70%" height="0.75rem" className="skeleton-gap" />
        </div>
      ))}

      {/* the dark "add" box */}
      <div className="bento-tile bento-dark" aria-hidden="true">
        <div className="skeleton-dark-text">
          <Skeleton width="12rem" height="1.4rem" className="skeleton-on-dark" />
          <Skeleton width="8rem" height="0.8rem" className="skeleton-on-dark skeleton-gap" />
        </div>
        <div className="skeleton-quick-add">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} width="5.5rem" height="2rem" radius="999px" className="skeleton-on-dark" />
          ))}
        </div>
      </div>

      {/* continue writing */}
      <div className="bento-tile bento-hero" aria-hidden="true">
        <Skeleton width="9rem" height="0.7rem" />
        <div className="skeleton-recent">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton-recent-row">
              <Skeleton width="55%" height="1rem" />
              <Skeleton width="22%" height="0.75rem" />
            </div>
          ))}
        </div>
      </div>

      {/* a side box */}
      <div className="bento-tile bento-side" aria-hidden="true">
        <Skeleton width="7rem" height="0.7rem" />
        <div className="skeleton-gap">
          <SkeletonText lines={4} />
        </div>
      </div>
    </>
  );
}
