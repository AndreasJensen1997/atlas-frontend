import {useState} from "react";
import "./Overview.css";
import PageTransition from "../PageTransition/PageTransition.jsx";


function Overview({
                      title,
                      subtitle,
                      addLabel,
                      searchPlaceholder,
                      filters = ["All"],
                      items = [],
                      filterArea,
                  }) {
    const [query, setQuery] = useState("");
    const [activeFilter, setActiveFilter] = useState(filters[0]);

    const visibleItems = items.filter((item) => {
        const matchesQuery = item.title.toLowerCase().includes(query.trim().toLowerCase());
        const matchesFilter = activeFilter === filters[0] || item.group === activeFilter;
        return matchesQuery && matchesFilter;
    });

    return (
        <>
            <PageTransition>
                <div className="overview-wrapper">
                    <div className="overview-header-and-content">
                        <div className="overview-title-row">
                            <h1 className="overview-page-title">{title}</h1>
                            <button type="button" className="overview-add-button">{addLabel}</button>
                        </div>
                        <h2 className="overview-page-subtitle">{subtitle}</h2>
                    </div>

                    <div className="overview-toolbar">
                        <div className="overview-search-bar">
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
                            <input
                                id="overview-search"
                                type="text"
                                className="overview-search-input"
                                placeholder={searchPlaceholder}
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                        </div>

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

                    <div className="overview-grid">
                        {visibleItems.map((item) => (
                            <article key={item.id} className="overview-card">
                                <div
                                    className="overview-card-image"
                                    style={{backgroundColor: item.color || "var(--divider)"}}
                                />
                                <div className="overview-card-body">
                                    <h3 className="overview-card-title">{item.title}</h3>
                                    <p className="overview-card-subtitle">{item.subtitle}</p>
                                </div>
                            </article>
                        ))}
                    </div>

                    {visibleItems.length === 0 && (
                        <p className="overview-empty">
                            {items.length === 0 ? "Nothing here yet." : "Nothing matches your search."}
                        </p>
                    )}
                </div>
            </PageTransition>
        </>
    );
}

export default Overview;