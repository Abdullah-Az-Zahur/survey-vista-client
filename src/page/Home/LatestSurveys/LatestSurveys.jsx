import SectionTitle from "../../../components/SectionTitle/SectionTitle";
import useSurvey from "../../../hooks/useSurvey";
import SurveyCard from "../../../components/Shared/SurveyCard/SurveyCard";
import { motion } from "framer-motion";

const LatestSurveys = () => {
  const [data, loading, refetch, error] = useSurvey();
  const surveys = [...data]
    .sort((a, b) => {
      const dateA = new Date(a.createdAt || a.currentTime || 0).getTime();
      const dateB = new Date(b.createdAt || b.currentTime || 0).getTime();
      return dateB - dateA;
    })
    .slice(0, 6);

  return (
    <section className="section-block section-block--tint">
      <div className="page-container">
        <SectionTitle
          heading="Fresh questions, just added"
          subHeading="Just published"
        />
        {loading ? (
          <div className="empty-state">Loading new surveys…</div>
        ) : error ? (
          <div className="empty-state" role="alert">
            New surveys could not be loaded.{" "}
            <button className="text-button" type="button" onClick={() => refetch()}>
              Try again
            </button>
          </div>
        ) : surveys.length ? (
          <motion.div
            className="survey-grid"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.35 }}
          >
            {surveys.map((survey) => (
              <SurveyCard key={survey._id} survey={survey} />
            ))}
          </motion.div>
        ) : (
          <div className="empty-state">New surveys will appear here.</div>
        )}
      </div>
    </section>
  );
};

export default LatestSurveys;
