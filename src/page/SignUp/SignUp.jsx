import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { TbFidgetSpinner } from "react-icons/tb";
import { imageUpload } from "../../api/utils";
import useAuth from "../../hooks/useAuth";

const SignUp = () => {
  const navigate = useNavigate();
  const { createUser, signInWithGoogle, loading } = useAuth();
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    try {
      let photoURL = "";
      const image = form.get("image");
      if (image instanceof File && image.size > 0) {
        photoURL = await imageUpload(image);
      }

      await createUser({
        name: form.get("name"),
        email: form.get("email"),
        password: form.get("password"),
        photoURL,
      });
      toast.success("Your account is ready!");
      navigate("/", { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Unable to create account.");
    }
  };

  const handleGoogleSuccess = async (response) => {
    if (!response.credential) {
      toast.error("Google did not return a sign-in credential.");
      return;
    }
    try {
      await signInWithGoogle(response.credential);
      toast.success("Your account is ready!");
      navigate("/", { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Google sign-in failed.");
    }
  };

  return (
    <main className="auth-page">
      <motion.section
        className="auth-card auth-card--signup"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="auth-card__intro">
          <Link to="/" className="brand-lockup">
            <span className="brand-mark">S</span>
            <span>Survey Vista</span>
          </Link>
          <p className="eyebrow">MAKE EVERY OPINION COUNT</p>
          <h1>Better decisions begin with you.</h1>
          <p className="auth-copy">
            Join a community turning real experiences into meaningful insights.
          </p>
          <div className="auth-note">
            <span aria-hidden="true">✳</span>
            Create a free account and take part in the conversation.
          </div>
        </div>

        <div className="auth-card__form">
          <div className="auth-heading">
            <h2>Create your account</h2>
            <p>It only takes a moment to get started.</p>
          </div>
          <form onSubmit={handleSubmit} className="auth-fields">
            <label>
              Your name
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Alex Morgan"
                required
              />
            </label>
            <label>
              Email address
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                name="password"
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
                placeholder="At least 8 characters"
                required
              />
            </label>
            <label>
              Profile photo <span className="field-optional">optional</span>
              <input type="file" name="image" accept="image/*" />
            </label>
            <button className="button button--primary auth-submit" disabled={loading}>
              {loading ? <TbFidgetSpinner className="animate-spin" /> : "Create account"}
            </button>
          </form>

          <div className="auth-divider"><span>or sign up with</span></div>
          {googleClientId ? (
            <div className="google-login">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => toast.error("Google sign-in was cancelled or failed.")}
                width="320"
                text="signup_with"
                shape="rectangular"
                theme="outline"
              />
            </div>
          ) : (
            <p className="auth-config-note">
              Google sign-in will be available after `VITE_GOOGLE_CLIENT_ID`
              is configured.
            </p>
          )}
          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </motion.section>
    </main>
  );
};

export default SignUp;
