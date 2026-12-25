import PropTypes from "prop-types";
import { Navigate } from "react-router-dom";
import LoadingSpinner from "../components/Shared/LoadingSpinner";
import useRole from "../hooks/useRole";

const ProRoute = ({ children }) => {
  const [role, isLoading] = useRole();
  if (isLoading) return <LoadingSpinner />;
  if (role === "pro-user") return children;
  return <Navigate to="/pricing" replace />;
};

ProRoute.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ProRoute;
