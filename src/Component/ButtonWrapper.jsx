import PropTypes from "prop-types";

const ButtonWrapper = ({ onClick = () => {}, children, ...rest }) => (
  <button type="button" className="btn" onClick={onClick} {...rest}>
    {children}
  </button>
);

ButtonWrapper.propTypes = {
  onClick: PropTypes.func,
  children: PropTypes.node,
};

export default ButtonWrapper;
