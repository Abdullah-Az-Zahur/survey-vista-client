import PropTypes from "prop-types";
import { NavLink } from "react-router-dom";

const MenuItem = ({ label, address, icon: Icon, onClick }) => {
  return (
    <NavLink
      to={address}
      end
      onClick={onClick}
    >
      {Icon && <Icon aria-hidden="true" />}
      <span>{label}</span>
    </NavLink>
  );
};

MenuItem.propTypes = {
  label: PropTypes.string.isRequired,
  address: PropTypes.string.isRequired,
  icon: PropTypes.elementType,
  onClick: PropTypes.func,
};

export default MenuItem;