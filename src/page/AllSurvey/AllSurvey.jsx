import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import LoadingSpinner from "../../components/Shared/LoadingSpinner";
import SurveyCard from "../../components/Shared/SurveyCard/SurveyCard";
import useSurvey from "../../hooks/useSurvey";

const PAGE_SIZE = 9;

const AllSurvey = () => {
  const [surveys, loading, refetch, error] = useSurvey();
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("popular");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const categories = useMemo(
    () => [...new Set(surveys.map((survey) => survey.category).filter(Boolean))].sort(),
    [surveys]
  );

  const filteredSurveys = useMemo(() => {
    const query = search.trim().toLowerCase();
    const matches = surveys.filter((survey) => {
      const searchableText = `${survey.title || ""} ${survey.description || ""} ${survey.category || ""}`.toLowerCase();
      return (
        (!category || survey.category === category) &&
        (!query || searchableText.includes(query))
      );
    });

    return matches.sort((a, b) => {
      if (sort === "popular") {
        const votesA = (Number(a.yes) || 0) + (Number(a.no) || 0);
        const votesB = (Number(b.yes) || 0) + (Number(b.no) || 0);
        return votesB - votesA;
      }
      const dateA = new Date(
        sort === "deadline" ? a.deadline : a.createdAt || a.currentTime || 0
      ).getTime();
      const dateB = new Date(
        sort === "deadline" ? b.deadline : b.createdAt || b.currentTime || 0
      ).getTime();
      return sort === "deadline" ? dateA - dateB : dateB - dateA;
    });
  }, [surveys, category, search, sort]);

  const pageCount = Math.ceil(filteredSurveys.length / PAGE_SIZE);
  const pageSurveys = filteredSurveys.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  if (loading) return <LoadingSpinner />;
  if (error) {
    return (
      <div className="page-container surveys-page">
        <div className="empty-state" role="alert">
          <h1>Surveys could not be loaded.</h1>
          <p>{error.response?.data?.message || "Check the API connection and try again."}</p>
          <button className="button button--primary" type="button" onClick={() => refetch()}>
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container surveys-page">
      <header className="surveys-intro">
        <p className="eyebrow">Your next question is waiting</p>
        <h1>Explore surveys</h1>
        <p>
          Find a topic you care about, share your perspective, and see what the
          community thinks.
        </p>
      </header>

      <section className="survey-browser" aria-label="Survey browser">
        <div className="survey-filters">
          <label className="survey-search">
            <span className="sr-only">Search surveys</span>
            <input
              type="search"
              placeholder="Search by title, topic, or keyword"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
            />
          </label>
          <label>
            <span className="sr-only">Filter by category</span>
            <select
              className="filter-control"
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                setPage(1);
              }}
            >
              <option value="">All topics</option>
              {categories.map((value) => (
                <option value={value} key={value}>{value}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Sort surveys</span>
            <select
              className="filter-control"
              value={sort}
              onChange={(event) => {
                setSort(event.target.value);
                setPage(1);
              }}
            >
              <option value="popular">Most votes</option>
              <option value="newest">Recently added</option>
              <option value="deadline">Deadline soon</option>
            </select>
          </label>
        </div>

        <div className="survey-results-heading">
          <p>
            <strong>{filteredSurveys.length}</strong>{" "}
            {filteredSurveys.length === 1 ? "survey" : "surveys"} found
          </p>
          <button
            className="text-button"
            type="button"
            onClick={() => {
              setCategory("");
              setSort("popular");
              setSearch("");
              setPage(1);
            }}
          >
            Clear filters
          </button>
        </div>

        {pageSurveys.length ? (
          <div className="survey-grid">
            {pageSurveys.map((survey) => (
              <SurveyCard key={survey._id} survey={survey} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No surveys match those filters.</h2>
            <p>Try another keyword or clear your filters.</p>
          </div>
        )}

        {pageCount > 1 && (
          <nav className="pagination" aria-label="Survey pages">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((current) => current - 1)}
            >
              Previous
            </button>
            <span>Page {page} of {pageCount}</span>
            <button
              type="button"
              disabled={page === pageCount}
              onClick={() => setPage((current) => current + 1)}
            >
              Next
            </button>
          </nav>
        )}
      </section>

      <p className="survey-browser-cta">
        Want to create your own survey? <Link to="/signup">Join Survey Vista</Link>
      </p>
    </div>
  );
};

export default AllSurvey;
