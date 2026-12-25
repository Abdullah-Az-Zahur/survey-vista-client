import { Link } from "react-router-dom";
import { HiOutlineCheck } from "react-icons/hi";

const benefits = [
  "Everything in the free membership",
  "Comment on surveys and add context",
  "A richer way to join the conversation",
];

const Pricing = () => (
  <main className="pricing-page page-container">
    <header className="pricing-intro">
      <p className="eyebrow">Simple, transparent membership</p>
      <h1>More ways to be heard.</h1>
      <p>
        Explore and vote for free. Upgrade when you are ready to add your voice
        to the discussion.
      </p>
    </header>

    <div className="pricing-grid">
      <section className="pricing-card">
        <span className="topic-pill">Free</span>
        <h2>Community</h2>
        <p>For people who want to explore and share their point of view.</p>
        <div className="pricing-price">$0 <span>always</span></div>
        <ul>
          <li><HiOutlineCheck /> Browse public surveys</li>
          <li><HiOutlineCheck /> Vote and follow results</li>
          <li><HiOutlineCheck /> Personal response history</li>
        </ul>
        <Link to="/allSurveys" className="button button--outline">
          Explore surveys
        </Link>
      </section>

      <section className="pricing-card pricing-card--featured">
        <span className="pricing-badge">A little more voice</span>
        <span className="topic-pill">Pro membership</span>
        <h2>Pro</h2>
        <p>For people who want to bring context to their feedback.</p>
        <div className="pricing-price">$10 <span>one-time</span></div>
        <ul>
          {benefits.map((benefit) => (
            <li key={benefit}><HiOutlineCheck /> {benefit}</li>
          ))}
        </ul>
        <Link
          to="/payment"
          state={{ type: "pro" }}
          className="button button--primary"
        >
          Become a Pro member <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
    <p className="pricing-footnote">
      Payments are securely processed by Stripe. Membership access is applied
      after the server confirms payment.
    </p>
  </main>
);

export default Pricing;
