import { FaPlus, FaClipboardList, FaChartPie, FaCommentAlt } from "react-icons/fa";
import PropTypes from "prop-types";
import MenuItem from "./MenuItem";

const SurveyorMenu = ({ onNavigate }) => (
  <>
    <MenuItem
      icon={FaChartPie}
      label="Overview"
      address="/dashboard"
      onClick={onNavigate}
    />
    <MenuItem
      icon={FaPlus}
      label="Create a survey"
      address="create-survey"
      onClick={onNavigate}
    />
    <MenuItem
      icon={FaClipboardList}
      label="My surveys"
      address="my-listings"
      onClick={onNavigate}
    />
    <MenuItem
      icon={FaChartPie}
      label="Responses"
      address="survey-history"
      onClick={onNavigate}
    />
    <MenuItem
      icon={FaCommentAlt}
      label="Admin feedback"
      address="feedbacks"
      onClick={onNavigate}
    />
    <MenuItem
      icon={FaChartPie}
      label="Pro membership"
      address="/pricing"
      onClick={onNavigate}
    />
  </>
);

export default SurveyorMenu;

SurveyorMenu.propTypes = {
  onNavigate: PropTypes.func,
};
