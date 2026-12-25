import { GrLogout } from "react-icons/gr";
import { Link, useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import toast from "react-hot-toast";
import { FaRegCommentDots, FaUserPlus } from "react-icons/fa";
import useAuth from "../../../hooks/useAuth";
import useRole from "../../../hooks/useRole";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import AdminMenu from "./Menu/AdminMenu";
import SurveyorMenu from "./Menu/SurveyorMenu";
import UserMenu from "./Menu/UserMenu";
import MenuItem from "./Menu/MenuItem";

const Sidebar = ({ isOpen, onClose }) => {
  const { logOut, refreshUser, user } = useAuth();
  const [role] = useRole();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const handleLogout = () => {
    logOut();
    toast.success("You have been signed out.");
    navigate("/", { replace: true });
  };

  const requestSurveyorAccess = async () => {
    try {
      await axiosSecure.put("/user", { status: "Requested" });
      await refreshUser();
      toast.success("Your surveyor access request has been sent.");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to send request.");
    }
  };

  return (
    <aside
      className={`dashboard-sidebar${isOpen ? " dashboard-sidebar--open" : ""}`}
      aria-label="Dashboard navigation"
    >
      <div>
        <Link to="/" className="brand-lockup" onClick={onClose}>
          <span className="brand-mark">S</span>
          <span>Survey Vista</span>
        </Link>
        <div className="dashboard-user">
          <span className="dashboard-user__avatar">
            {(user?.displayName || user?.email || "S").charAt(0).toUpperCase()}
          </span>
          <span>
            <strong>{user?.displayName || "Welcome"}</strong>
            <small>{role || "Member"}</small>
          </span>
        </div>
        <nav className="dashboard-menu">
          {role === "admin" ? (
            <AdminMenu onNavigate={onClose} />
          ) : role === "surveyor" ? (
            <SurveyorMenu onNavigate={onClose} />
          ) : (
            <UserMenu onNavigate={onClose} />
          )}
          {role === "pro-user" && (
            <MenuItem
              icon={FaRegCommentDots}
              label="My comments"
              address="comments"
              onClick={onClose}
            />
          )}
        </nav>
      </div>
      <div className="dashboard-sidebar-bottom">
        {role === "user" && (
          <button
            type="button"
            onClick={requestSurveyorAccess}
            disabled={user?.status === "Requested"}
          >
            <FaUserPlus aria-hidden="true" />
            <span>{user?.status === "Requested" ? "Surveyor request pending" : "Request surveyor access"}</span>
          </button>
        )}
        <MenuItem
          label="Profile settings"
          address="profile"
          onClick={onClose}
        />
        <button type="button" onClick={handleLogout}>
          <GrLogout aria-hidden="true" />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

Sidebar.propTypes = {
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
};
