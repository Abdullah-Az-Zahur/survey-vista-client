import { FaClipboardList, FaRegFlag, FaSearch, FaStar } from "react-icons/fa";
import PropTypes from "prop-types";
import MenuItem from "./MenuItem";

const UserMenu = ({ onNavigate }) => (
  <>
    <MenuItem
      icon={FaSearch}
      label="Explore surveys"
      address="/allSurveys"
      onClick={onNavigate}
    />
    <MenuItem
      icon={FaClipboardList}
      label="My responses"
      address="survey-history"
      onClick={onNavigate}
    />
    <MenuItem
      icon={FaRegFlag}
      label="My reports"
      address="my-reports"
      onClick={onNavigate}
    />
    <MenuItem
      icon={FaStar}
      label="Pro membership"
      address="/pricing"
      onClick={onNavigate}
    />
  </>
);

export default UserMenu;

UserMenu.propTypes = {
  onNavigate: PropTypes.func,
};
