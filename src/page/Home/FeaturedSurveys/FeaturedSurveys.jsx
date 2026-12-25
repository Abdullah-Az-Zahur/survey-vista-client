import GoogleAd from "../../../components/GoogleAd/GoogleAd";
import SectionTitle from "../../../components/SectionTitle/SectionTitle";
import SurveyCard from "../../../components/Shared/SurveyCard/SurveyCard";
import useSurvey from "../../../hooks/useSurvey";
import { motion } from "framer-motion";

const FeaturedSurveys = () => {
  const [data, loading, refetch, error] = useSurvey();
  const surveys = [...data]
    .sort(
      (a, b) =>
        (Number(b.yes) || 0) +
        (Number(b.no) || 0) -
        ((Number(a.yes) || 0) + (Number(a.no) || 0))
    )
    .slice(0, 6);

  return (
    <section className="section-block">
      <div className="page-container">
        <SectionTitle
          heading="The conversations people care about"
          subHeading="Community favorites"
        />
        {loading ? (
          <div className="empty-state">Loading community surveys…</div>
        ) : error ? (
          <div className="empty-state" role="alert">
            Surveys could not be loaded.{" "}
            <button className="text-button" type="button" onClick={() => refetch()}>
              Try again
            </button>
          </div>
        ) : surveys.length ? (
          <motion.div
            className="survey-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.07 } },
            }}
          >
            {surveys.map((survey) => (
              <motion.div
                key={survey._id}
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.3 }}
              >
                <SurveyCard survey={survey} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="empty-state">No published surveys yet. Check back soon.</div>
        )}
        <div className="homepage-ad">
          <GoogleAd />
        </div>
      </div>
    </section>
  );
};

export default FeaturedSurveys;
