import { Link, useLocation, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { TbFidgetSpinner } from "react-icons/tb";
import useAuth from "../../hooks/useAuth";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn, signInWithGoogle, loading } = useAuth();
  const from = location.state?.from || location.state || "/";
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    try {
      await signIn(form.get("email"), form.get("password"));
      toast.success("Welcome back!");
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to sign in.");
    }
  };

  const handleGoogleSuccess = async (response) => {
    if (!response.credential) {
      toast.error("Google did not return a sign-in credential.");
      return;
    }
    try {
      await signInWithGoogle(response.credential);
      toast.success("Signed in with Google!");
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Google sign-in failed.");
    }
  };

  return (
    <main className="auth-page">
      <motion.section
        className="auth-card"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="auth-card__intro">
          <Link to="/" className="brand-lockup">
            <span className="brand-mark">S</span>
            <span>Survey Vista</span>
          </Link>
          <p className="eyebrow">YOUR VOICE, IN THE BIG PICTURE</p>
          <h1>Welcome back.</h1>
          <p className="auth-copy">
            Sign in to share your perspective and follow the results that
            matter to you.
          </p>
          <div className="auth-note">
            <span aria-hidden="true">✳</span>
            Thoughtful feedback starts with a better question.
          </div>
        </div>

        <div className="auth-card__form">
          <div className="auth-heading">
            <h2>Sign in to your account</h2>
            <p>Enter the details you used when you joined.</p>
          </div>
          <form onSubmit={handleSubmit} className="auth-fields">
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
                autoComplete="current-password"
                placeholder="At least 8 characters"
                required
              />
            </label>
            <button className="button button--primary auth-submit" disabled={loading}>
              {loading ? <TbFidgetSpinner className="animate-spin" /> : "Sign in"}
            </button>
          </form>

          <div className="auth-divider"><span>or continue with</span></div>
          {googleClientId ? (
            <div className="google-login">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => toast.error("Google sign-in was cancelled or failed.")}
                width="320"
                text="continue_with"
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
            New to Survey Vista? <Link to="/signup">Create an account</Link>
          </p>
        </div>
      </motion.section>
    </main>
  );
};

export default Login;
