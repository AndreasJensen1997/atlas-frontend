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
            <p className="results"> {visibleItems.length} {visibleItems.length === 1 ? "Result" :  "Results"} </p>
          </div>

          {/* ===== OVERVIEW CARDS =====*/}
          <div className="overview-grid">
            {visibleItems.map((item) => (
              <article key={item.id} className="overview-card">
                {item.image ? (
                  <img loading="lazy" className="overview-card-image" src={item.image} alt={item.title ?? item.name} />
                ) : (
                  <div
                    className="overview-card-placeholder-image"
                    style={{ backgroundColor: item.color || "var(--divider)" }}
                  />
                )}
                <div className="overview-card-body">
                  <Link className="overview-card-title">{item.title ? item.title : item.name}</Link>
                  <div className="overview-subtitle-and-arrow">
                    <p className="overview-card-subtitle">{item.subtitle ? item.subtitle : item.address ? item.address : item.relation}</p>
                    <Link to={`/detail/${pageType}/${item.id}`}>
                      <svg className="overview-arrow" width="20" height="20" viewBox="0 0 37 37" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20.3455 5.62559C20.8056 5.16566 21.4295 4.90729 22.08 4.90729C22.7306 4.90729 23.3545 5.16566 23.8145 5.62559L34.8545 16.6656C35.3145 17.1257 35.5728 17.7496 35.5728 18.4001C35.5728 19.0506 35.3145 19.6745 34.8545 20.1346L23.8145 31.1746C23.3518 31.6215 22.7321 31.8688 22.0888 31.8632C21.4456 31.8576 20.8303 31.5996 20.3754 31.1447C19.9205 30.6898 19.6625 30.0745 19.6569 29.4313C19.6513 28.788 19.8986 28.1683 20.3455 27.7056L26.9867 20.8534H3.68002C3.02935 20.8534 2.40534 20.595 1.94525 20.1349C1.48516 19.6748 1.22668 19.0508 1.22668 18.4001C1.22668 17.7494 1.48516 17.1254 1.94525 16.6653C2.40534 16.2052 3.02935 15.9468 3.68002 15.9468H26.9867L20.3455 9.0946C19.8856 8.63454 19.6272 8.01063 19.6272 7.3601C19.6272 6.70956 19.8856 6.08566 20.3455 5.62559Z" fill="#AA9A87" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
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
