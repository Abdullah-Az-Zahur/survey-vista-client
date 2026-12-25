import { Helmet } from "react-helmet-async";
import avatarImg from "../../../assets/image/avater/user.png";
import LoadingSpinner from "../../../components/Shared/LoadingSpinner";
import useAuth from "../../../hooks/useAuth";
import useRole from "../../../hooks/useRole";

const Profile = () => {
  const { user, loading } = useAuth();
  const [role, isLoading] = useRole();

  if (isLoading || loading) return <LoadingSpinner />;

  return (
    <section className="profile-page">
      <Helmet><title>Profile | Survey Vista</title></Helmet>
      <header className="dashboard-page-heading">
        <p className="eyebrow">Account</p>
        <h1>Your profile</h1>
        <p>Account details and membership information.</p>
      </header>
      <article className="dashboard-card profile-card">
        <div className="profile-card__banner" />
        <img
          src={user?.photoURL || avatarImg}
          alt=""
          className="profile-avatar"
          referrerPolicy="no-referrer"
        />
        <span className="topic-pill profile-role">{role || "Member"}</span>
        <h2>{user?.displayName || "Survey Vista member"}</h2>
        <p>{user?.email}</p>
        <div className="profile-details">
          <div><span>Account type</span><strong>{role || "User"}</strong></div>
          <div><span>Membership</span><strong>{user?.pro === "yes" || role === "pro-user" ? "Pro" : "Community"}</strong></div>
          <div><span>Account status</span><strong>{user?.status || "Verified"}</strong></div>
        </div>
      </article>
    </section>
  );
};

export default Profile;
