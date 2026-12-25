import PropTypes from "prop-types";

const SectionTitle = ({ heading, subHeading, align = "left" }) => (
  <div className={`section-heading${align === "center" ? " section-heading--center" : ""}`}>
    <div>
      {subHeading && <p className="eyebrow">{subHeading}</p>}
      <h2>{heading}</h2>
    </div>
  </div>
);

SectionTitle.propTypes = {
  heading: PropTypes.string.isRequired,
  subHeading: PropTypes.string,
  align: PropTypes.oneOf(["left", "center"]),
};

export default SectionTitle;
