import { useState } from "react";
import { HiOutlineChevronDown, HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { Link, NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import avatarImg from "../../../assets/image/avater/user.png";
import useAuth from "../../../hooks/useAuth";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Explore surveys", to: "/allSurveys" },
  { label: "Pricing", to: "/pricing" },
];

const Navbar = () => {
  const { user, logOut } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const closeMenus = () => {
    setMobileOpen(false);
    setProfileOpen(false);
  };

  const handleLogout = () => {
    logOut();
    closeMenus();
    toast.success("You have been signed out.");
    navigate("/", { replace: true });
  };

  const navLinks = () =>
    navigation.map((item) => (
      <NavLink
        key={item.to}
        to={item.to}
        end={item.to === "/"}
        onClick={closeMenus}
        className={({ isActive }) =>
          `nav-link${isActive ? " nav-link--active" : ""}`
        }
      >
        {item.label}
      </NavLink>
    ));

  return (
    <header className="site-header">
      <div className="nav-container">
        <Link to="/" className="brand-lockup" onClick={closeMenus}>
          <span className="brand-mark">S</span>
          <span>Survey Vista</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          {navLinks()}
        </nav>

        <div className="nav-actions nav-actions--desktop">
          {user ? (
            <>
              <Link to="/dashboard" className="button button--outline">
                Dashboard
              </Link>
              <div className="profile-menu">
                <button
                  className="profile-trigger"
                  type="button"
                  aria-expanded={profileOpen}
                  aria-label="Open profile menu"
                  onClick={() => setProfileOpen((open) => !open)}
                >
                  <img
                    src={user.photoURL || avatarImg}
                    alt=""
                    referrerPolicy="no-referrer"
                  />
                  <HiOutlineChevronDown aria-hidden="true" />
                </button>
                {profileOpen && (
                  <div className="profile-dropdown">
                    <Link to="/dashboard/profile" onClick={closeMenus}>
                      My profile
                    </Link>
                    <button type="button" onClick={handleLogout}>
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Sign in
              </Link>
              <Link to="/signup" className="button button--primary">
                Get started
              </Link>
            </>
          )}
        </div>

        <button
          className="mobile-nav-toggle"
          type="button"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navLinks()}
          <div className="mobile-nav-actions">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="button button--outline"
                  onClick={closeMenus}
                >
                  Dashboard
                </Link>
                <button
                  className="button button--primary"
                  type="button"
                  onClick={handleLogout}
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="button button--outline"
                  onClick={closeMenus}
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  className="button button--primary"
                  onClick={closeMenus}
                >
                  Get started
                </Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
