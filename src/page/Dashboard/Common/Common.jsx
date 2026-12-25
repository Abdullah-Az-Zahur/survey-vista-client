import { Link } from "react-router-dom";
import { FaArrowRight, FaChartLine, FaClipboardList, FaUsers } from "react-icons/fa";
import useAuth from "../../../hooks/useAuth";
import useRole from "../../../hooks/useRole";
import useSurvey from "../../../hooks/useSurvey";

const Common = () => {
  const { user } = useAuth();
  const [role] = useRole();
  const [surveys, , , surveyError] = useSurvey();
  const voteCount = surveys.reduce(
    (total, survey) => total + (Number(survey.yes) || 0) + (Number(survey.no) || 0),
    0
  );
  const recentSurveys = [...surveys]
    .sort(
      (a, b) =>
        new Date(b.createdAt || b.currentTime || 0) -
        new Date(a.createdAt || a.currentTime || 0)
    )
    .slice(0, 4);
  const primaryAction =
    role === "admin"
      ? { to: "/dashboard/manage-users", label: "Manage users" }
      : role === "surveyor"
        ? { to: "/dashboard/create-survey", label: "Create a survey" }
        : { to: "/allSurveys", label: "Explore surveys" };

  return (
    <section>
      <header className="dashboard-welcome">
        <div>
          <p className="eyebrow">{role || "member"} workspace</p>
          <h1>Good to see you, {user?.displayName?.split(" ")[0] || "there"}.</h1>
          <p>Here is a quick look at what is happening in Survey Vista.</p>
        </div>
        <Link className="button button--primary" to={primaryAction.to}>
          {primaryAction.label} <FaArrowRight aria-hidden="true" />
        </Link>
      </header>

      {surveyError && (
        <div className="empty-state dashboard-data-warning" role="alert">
          Live survey statistics are temporarily unavailable.
        </div>
      )}
      <div className="metric-grid">
        <article className="metric-card">
          <span className="metric-icon"><FaClipboardList /></span>
          <p>Published surveys</p>
          <strong>{surveyError ? "—" : surveys.length}</strong>
        </article>
        <article className="metric-card">
          <span className="metric-icon metric-icon--lime"><FaChartLine /></span>
          <p>Community responses</p>
          <strong>{surveyError ? "—" : voteCount}</strong>
        </article>
        <article className="metric-card">
          <span className="metric-icon metric-icon--blue"><FaUsers /></span>
          <p>Topics covered</p>
          <strong>{surveyError ? "—" : new Set(surveys.map((survey) => survey.category).filter(Boolean)).size}</strong>
        </article>
      </div>

      <div className="dashboard-section-heading">
        <div>
          <p className="eyebrow">The latest</p>
          <h2>Recently published</h2>
        </div>
        <Link to="/allSurveys">View all surveys <FaArrowRight /></Link>
      </div>
      {recentSurveys.length ? (
        <div className="dashboard-list">
          {recentSurveys.map((survey) => (
            <Link
              className="dashboard-card recent-survey"
              to={`/survey/${survey._id}`}
              key={survey._id}
            >
              <span className="topic-pill">{survey.category || "Community"}</span>
              <strong>{survey.title}</strong>
              <FaArrowRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty-state">New community surveys will appear here.</div>
      )}
    </section>
  );
};

export default Common;
