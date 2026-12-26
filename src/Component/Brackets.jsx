import PropTypes from "prop-types";

// The two halves of the wordmark, drawn so they can scale and move on their own.
// `bold` is the heavy pair that frames images: it always closes with a slash and
// sits on opposite corners, so it reads as a code tag and not as carousel arrows.
export const OpenBracket = ({ className = "", bold = false }) => (
  <svg
    className={`bracket ${bold ? "bracket--bold" : ""} ${className}`}
    viewBox="0 0 58 100"
    aria-hidden="true"
  >
    <polyline points="51,7 12,50 51,93" />
  </svg>
);

export const CloseBracket = ({ className = "", slash = false, bold = false }) => (
  <svg
    className={`bracket ${bold ? "bracket--bold" : ""} ${className}`}
    viewBox={bold ? "-72 0 130 100" : slash ? "-52 0 110 100" : "0 0 58 100"}
    aria-hidden="true"
  >
    {bold && <line x1="-58" y1="100" x2="-24" y2="0" />}
    {slash && !bold && <line x1="-40" y1="100" x2="-6" y2="0" />}
    <polyline points="7,7 46,50 7,93" />
  </svg>
);

OpenBracket.propTypes = { className: PropTypes.string, bold: PropTypes.bool };
CloseBracket.propTypes = {
  className: PropTypes.string,
  slash: PropTypes.bool,
  bold: PropTypes.bool,
};
