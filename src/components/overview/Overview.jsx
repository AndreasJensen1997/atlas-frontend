/*===== IMPORTS  =====*/
import { useState } from "react";
import "./Overview.css";
import PageTransition from "../PageTransition/PageTransition.jsx";
import { Link } from "react-router-dom";
import { Skeleton, SkeletonText } from "../skeleton/Skeleton.jsx";
import SearchInput from "../searchInput/SearchInput.jsx";


function Overview({
  pageType,
  title,
  subtitle,
  addLabel,
  searchPlaceholder,
  filters = ["All"],
  items = [],
  filterArea,
  loading = false,
  error = "",
}) {

  /* ===== STATES =====*/
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState(filters[0]);

  /* ===== HELPERS =====*/
  const visibleItems = items.filter((item) => {
    const text = (item.title ?? item.name ?? "").toLowerCase();
    const matchesQuery = text.includes(query.trim().toLowerCase());
    const matchesFilter =
      activeFilter === filters[0] || item.group === activeFilter;
    return matchesQuery && matchesFilter;
  });

  /*===== RENDER  =====*/
  return (
    <>
      <PageTransition>
        <div className="overview-wrapper">

          {/* ===== HEADER =====*/}
          <div className="overview-header-and-content">
            <div className="overview-title-row">
              <Link className="overview-page-title">{title}</Link>
              <Link to={`/create/${pageType}`} className="overview-add-button">
                +  
                {addLabel}
              </Link>
            </div>
            <h2 className="overview-page-subtitle">{subtitle}</h2>
          </div>

          <div className="overview-toolbar">

            {/* ===== SEARCH BAR =====*/}
            <div className="overview-search-bar">
              <SearchInput
                value={query}
                onChange={setQuery}
                placeholder={searchPlaceholder}
              />
            </div>

            {/* ===== FILTERS =====*/}
            {filterArea ?? (
              <div className="overview-filters">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    className={`overview-filter ${filter === activeFilter ? "overview-filter--active" : ""}`}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="results"> {visibleItems.length} {visibleItems.length === 1 ? "Result" : "Results"} </p>
          </div>

          {/* ===== OVERVIEW CARDS ===== */}
          <div className="overview-grid">
            {visibleItems.map((item) => {
              const title = item.title ?? item.name;
              const subtitle = item.subtitle ?? item.address ?? item.relation;
              const to = `/detail/${pageType}/${item.id}`;

              return (
                <article key={item.id} className="overview-card">
                  <div className="overview-card-media">
                    {item.image ? (
                      <img
                        loading="lazy"
                        className="overview-card-image"
                        src={item.image}
                        alt={title}
                      />
                    ) : (
                      <div
                        className="overview-card-placeholder-image"
                        style={{ backgroundColor: item.color || "var(--divider)" }}
                      />
                    )}

                    <Link className="overview-card-open" to={to} aria-label={`Åbn ${title}`}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M4.5 11.5l7-7M5.5 4.5h6v6"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Link>
                  </div>

                  <div className="overview-card-body">
                    <Link className="overview-card-title" to={to}>
                      {title}
                    </Link>
                    {subtitle && <p className="overview-card-subtitle">{subtitle}</p>}
                  </div>
                </article>
              );
            })}
          </div>

          {/* ===== SKELETON =====*/}
          {loading && (
            <div className="overview-grid" aria-busy="true">
              {Array.from({ length: 6 }).map((_, i) => (
                <article key={i} className="overview-card">
                  <Skeleton className="overview-card-image" />
                  <div className="overview-card-body">
                    <SkeletonText lines={2} />
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* ===== ERROR =====*/}
          {error && (
            <p className="overview-empty" role="alert">
              {error}
            </p>
          )}

          {!loading && !error && visibleItems.length === 0 && (
            <p className="overview-empty">
              {items.length === 0
                ? "Nothing here yet."
                : "Nothing matches your search."}
            </p>
          )}
        </div>
      </PageTransition>
    </>
  );
}

export default Overview;
