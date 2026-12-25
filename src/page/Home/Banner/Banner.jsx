import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import useSurvey from "../../../hooks/useSurvey";

const Banner = () => {
  const [surveys, , , error] = useSurvey();
  const totalVotes = surveys.reduce(
    (total, survey) => total + (Number(survey.yes) || 0) + (Number(survey.no) || 0),
    0
  );
  const topicCount = new Set(surveys.map((survey) => survey.category).filter(Boolean)).size;

  return (
    <section className="hero-section">
      <div className="page-container hero-content">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <p className="eyebrow">A clearer view starts with a question</p>
          <h1>
            Make your voice
            <br />
            <span>part of the picture.</span>
          </h1>
          <p>
            Explore thoughtful surveys, share what you know, and turn everyday
            opinions into insights that move things forward.
          </p>
          <div className="hero-actions">
            <Link to="/allSurveys" className="button button--lime">
              Explore surveys <span aria-hidden="true">↗</span>
            </Link>
            <Link to="/signup" className="button button--glass">
              Join the community
            </Link>
          </div>
          <div className="hero-stats" aria-label="Survey Vista activity">
            <div className="hero-stat">
              <strong>{error ? "—" : surveys.length}</strong>
              <span>surveys to explore</span>
            </div>
            <div className="hero-stat">
              <strong>{error ? "—" : totalVotes}</strong>
              <span>voices shared</span>
            </div>
            <div className="hero-stat">
              <strong>{error ? "—" : topicCount}</strong>
              <span>topics covered</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Banner;
