import PropTypes from "prop-types";

// The two halves of the wordmark, drawn so they can scale and move on their own.
export const OpenBracket = ({ className = "" }) => (
  <svg className={`bracket ${className}`} viewBox="0 0 58 100" aria-hidden="true">
    <polyline points="51,7 12,50 51,93" />
  </svg>
);

export const CloseBracket = ({ className = "", slash = false }) => (
  <svg
    className={`bracket ${className}`}
    viewBox={slash ? "-52 0 110 100" : "0 0 58 100"}
    aria-hidden="true"
  >
    {slash && <line x1="-40" y1="100" x2="-6" y2="0" />}
    <polyline points="7,7 46,50 7,93" />
  </svg>
);

OpenBracket.propTypes = { className: PropTypes.string };
CloseBracket.propTypes = { className: PropTypes.string, slash: PropTypes.bool };
