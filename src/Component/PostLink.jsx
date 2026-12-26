import PropTypes from "prop-types";
import { FiArrowUpRight } from "react-icons/fi";

const PostLink = ({ href, about }) => (
  <a
    className="link"
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`See the LinkedIn post: ${about}`}
  >
    See the post <FiArrowUpRight aria-hidden="true" />
  </a>
);

PostLink.propTypes = {
  href: PropTypes.string.isRequired,
  about: PropTypes.string.isRequired,
};

export default PostLink;
