import SectionTitle from "../../../components/SectionTitle/SectionTitle";

const questions = [
  {
    question: "Do I need an account to explore surveys?",
    answer:
      "No. You can browse public surveys without signing in. Sign in when you are ready to vote or manage your dashboard.",
  },
  {
    question: "Who can create a survey?",
    answer:
      "Survey creation is available to approved surveyors. Use the dashboard to request surveyor access if your account does not have it yet.",
  },
  {
    question: "Can I change my vote later?",
    answer:
      "Each account can submit one response per survey. Review your choice before submitting; submitted responses are counted in the live results.",
  },
  {
    question: "What does Pro membership include?",
    answer:
      "Pro members can add comments to surveys and access the Pro features shown on the pricing page.",
  },
  {
    question: "How are survey results used?",
    answer:
      "Results help survey creators understand community feedback. Do not include personal or sensitive information in a public comment.",
  },
];

const FAQ = () => (
  <section className="section-block section-block--tint">
    <div className="page-container">
      <SectionTitle
        heading="Good questions deserve clear answers"
        subHeading="Frequently asked"
        align="center"
      />
      <div className="faq-list">
        {questions.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FAQ;
