import PropTypes from "prop-types";
import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";

const CheckoutForm = ({ type }) => {
  const [error, setError] = useState("");
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(true);
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();
  const { user, refreshUser } = useAuth();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    axiosSecure
      .post("/create-payment-intent", { membership: type })
      .then(({ data }) => {
        if (active) setClientSecret(data.clientSecret);
      })
      .catch((requestError) => {
        if (active) {
          setError(
            requestError.response?.data?.message || "Unable to start payment."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [axiosSecure, type]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stripe || !elements || !clientSecret) return;

    const card = elements.getElement(CardElement);
    if (!card) return;

    setLoading(true);
    setError("");
    try {
      const { paymentIntent, error: paymentError } =
        await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card,
            billing_details: {
              email: user.email,
              name: user.displayName || user.email,
            },
          },
        });

      if (paymentError) {
        setError(paymentError.message || "The payment could not be completed.");
        return;
      }
      if (paymentIntent?.status !== "succeeded") {
        setError("The payment has not been completed.");
        return;
      }

      await axiosSecure.post("/payments", {
        paymentIntentId: paymentIntent.id,
      });
      await refreshUser();
      await queryClient.invalidateQueries({ queryKey: ["role", user.email] });
      toast.success("Your Pro membership is active.");
      navigate("/dashboard", { replace: true });
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || "Unable to confirm payment."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <label className="checkout-card-label">Card details</label>
      <div className="checkout-card-element">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: "16px",
                color: "#1d2a28",
                "::placeholder": { color: "#95a19c" },
              },
              invalid: { color: "#b54747" },
            },
          }}
        />
      </div>
      {error && <p className="checkout-error" role="alert">{error}</p>}
      <button
        className="button button--primary checkout-submit"
        type="submit"
        disabled={!stripe || !clientSecret || loading}
      >
        {loading ? "Preparing secure checkout..." : "Pay $10 and join Pro"}
      </button>
      <p className="checkout-disclaimer">
        Secure payment processed by Stripe. Your account is upgraded only after
        the server verifies the payment.
      </p>
    </form>
  );
};

CheckoutForm.propTypes = {
  type: PropTypes.string,
};

export default CheckoutForm;
