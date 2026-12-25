import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SectionTitle from "../../../components/SectionTitle/SectionTitle";

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Find a question",
      description: "Browse surveys across topics and choose one that speaks to your experience.",
    },
    {
      number: "02",
      title: "Share your perspective",
      description: "Cast a considered vote. Pro members can add context with a comment.",
    },
    {
      number: "03",
      title: "See the bigger picture",
      description: "Follow the results and discover how your response fits into the community view.",
    },
  ];

  return (
    <section className="section-block">
      <div className="page-container">
        <SectionTitle
          heading="A few steps from question to insight"
          subHeading="How it works"
        />
        <motion.div
          className="steps-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {steps.map((step) => (
            <motion.article
              className="step-card"
              key={step.number}
              variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.35 }}
            >
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </motion.article>
          ))}
        </motion.div>
        <div className="how-it-works-cta">
          <p>Ready to add your perspective?</p>
          <Link to="/allSurveys" className="button button--primary">
            Find a survey <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;