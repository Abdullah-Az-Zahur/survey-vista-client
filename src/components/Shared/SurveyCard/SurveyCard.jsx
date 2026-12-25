import PropTypes from "prop-types";
import { Link } from "react-router-dom";

const SurveyCard = ({ survey }) => {
  const yes = Number(survey?.yes) || 0;
  const no = Number(survey?.no) || 0;
  const totalVotes = yes + no;
  const deadline = survey?.deadline
    ? new Date(survey.deadline).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Open";

  return (
    <article className="survey-card">
      <div className="survey-card__top">
        <span className="topic-pill">{survey?.category || "Community"}</span>
        <span aria-label={`${totalVotes} votes`} className="survey-card__votes">
          <span aria-hidden="true">◉</span> {totalVotes}
        </span>
      </div>

      <h3 className="survey-card__title">{survey?.title || "Untitled survey"}</h3>
      <p className="survey-card__description">
        {survey?.description || "Share your perspective and help shape the results."}
      </p>
      <div className="survey-card__bottom">
        <span>Closes {deadline}</span>
        <Link to={`/survey/${survey?._id}`} className="survey-card__cta">
          View survey <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
};

SurveyCard.propTypes = {
  survey: PropTypes.shape({
    _id: PropTypes.string,
    title: PropTypes.string,
    description: PropTypes.string,
    category: PropTypes.string,
    yes: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    no: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
    deadline: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.instanceOf(Date),
    ]),
  }).isRequired,
};

export default SurveyCard;
