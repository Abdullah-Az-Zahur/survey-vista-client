import { FaUsers, FaClipboardList, FaCreditCard, FaChartBar } from "react-icons/fa";
import PropTypes from "prop-types";
import MenuItem from "./MenuItem";

const AdminMenu = ({ onNavigate }) => (
  <>
    <MenuItem
      icon={FaChartBar}
      label="Overview"
      address="/dashboard"
      onClick={onNavigate}
    />
    <MenuItem
      icon={FaUsers}
      label="Manage users"
      address="manage-users"
      onClick={onNavigate}
    />
    <MenuItem
      icon={FaClipboardList}
      label="Survey moderation"
      address="surveys-status"
      onClick={onNavigate}
    />
    <MenuItem
      icon={FaCreditCard}
      label="Payments"
      address="all-payments"
      onClick={onNavigate}
    />
    <MenuItem
      icon={FaChartBar}
      label="Survey responses"
      address="all-survey-history"
      onClick={onNavigate}
    />
  </>
);

export default AdminMenu;

AdminMenu.propTypes = {
  onNavigate: PropTypes.func,
};
