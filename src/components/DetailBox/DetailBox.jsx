import "./DetailBox.css";

// The box in the right column of a detail page (and "Your page").
//
//   name       the name shown under the picture             "Maya Jensen"
//   image      (optional) url of a picture                  profilePic
//   color      (optional) color of the placeholder when there is no picture
//   rows       (optional) label/value pairs                 [{ label: "BORN", value: "15. marts 1997" }]
//   children   (optional) extra content under a divider     e.g. a list of all chapters
//
// A row with an empty value is skipped, so optional fields do not leave gaps.
function DetailBox({ name, image, color, rows = [], children }) {
  const visibleRows = rows.filter((row) => row.value);

  return (
    <div className="detail-box">
      
      

      {/* ===== PICTURE (or a colored placeholder with the first letter) ===== */}
      {image ? (
        <img className="detail-box-image" src={image} alt={name} />
      ) : (
        <div
          className="detail-box-placeholder"
          style={color ? { backgroundColor: color } : undefined}
          aria-hidden="true"
        >
          {name?.charAt(0).toUpperCase()}
        </div>
      )}

      

      <div className="detail-box-info">
        <h2 className="detail-box-name">{name}</h2>

        {/* ===== LABEL / VALUE ROWS ===== */}
        {visibleRows.length > 0 && (
          <dl className="detail-box-rows">
            {visibleRows.map((row) => (
              <div key={row.label}>
                <dt className="detail-box-label">{row.label}</dt>
                <dd className="detail-box-value">{row.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {/* ===== EXTRA CONTENT ===== */}
        {children && (
          <>
            <div className="detail-box-divider">
              <span className="detail-box-divider-line" />
            </div>
            {children}
          </>
        )}
      </div>

    </div>
  );
}

export default DetailBox;