import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { Link, useLocation } from "react-router-dom";
import CheckoutForm from "./CheckoutForm";

const publishableKey = import.meta.env.VITE_Payment_Gateway_PK;
const stripePromise = publishableKey ? loadStripe(publishableKey) : null;

const Payment = () => {
  const location = useLocation();
  const type = location.state?.type;

  if (!publishableKey) {
    return (
      <div className="page-container payment-page">
        <div className="empty-state">
          <h1>Payments are not configured</h1>
          <p>Add the Stripe publishable key to the client environment.</p>
        </div>
      </div>
    );
  }

  if (type !== "pro") {
    return (
      <div className="page-container payment-page">
        <div className="empty-state">
          <h1>Choose a membership first</h1>
          <p>Select Pro membership to continue to secure checkout.</p>
          <Link to="/pricing" className="button button--primary">View pricing</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container payment-page">
      <header className="payment-intro">
        <p className="eyebrow">One-time payment</p>
        <h1>Join Survey Vista Pro</h1>
        <p>Bring more context to the surveys that matter to you.</p>
      </header>
      <section className="payment-panel">
        <div className="payment-summary">
          <span className="topic-pill">Pro membership</span>
          <h2>Pro access</h2>
          <p>Comment on surveys and take part in richer conversations.</p>
          <strong>$10 <span>one-time</span></strong>
        </div>
        <div className="payment-form">
          <h2>Secure checkout</h2>
          <Elements stripe={stripePromise}>
            <CheckoutForm type={type} />
          </Elements>
        </div>
      </section>
    </div>
  );
};

export default Payment;
