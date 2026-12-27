import PropTypes from "prop-types";
import { OpenBracket, CloseBracket } from "@Component/Brackets";

// Cloudinary resizes and compresses on the fly, so the 2880px originals never ship.
// Pictures kept in this repo are used as they are.
const sized = (url, width) =>
  url.replace("/upload/", `/upload/f_auto,q_auto,c_limit,w_${width}/`);

const Shot = ({ project, sizes, eager = false, framed = false }) => (
  <figure className={framed ? "shot shot--framed" : "shot"}>
    <div
      className="shot__view"
      style={{ aspectRatio: `${project.imageWidth} / ${project.imageHeight}` }}
    >
      <img
        src={sized(project.image, 1440)}
        srcSet={
          project.image.includes("/upload/")
            ? [480, 960, 1440, 2160].map((w) => `${sized(project.image, w)} ${w}w`).join(", ")
            : undefined
        }
        sizes={sizes}
        width={project.imageWidth}
        height={project.imageHeight}
        alt={`The ${project.projectName} website`}
        loading={eager ? "eager" : "lazy"}
      />
    </div>
    {framed && (
      <>
        <OpenBracket bold className="shot__l" />
        <CloseBracket bold className="shot__r" />
      </>
    )}
  </figure>
);

Shot.propTypes = {
  project: PropTypes.object.isRequired,
  sizes: PropTypes.string.isRequired,
  eager: PropTypes.bool,
  framed: PropTypes.bool,
};

export default Shot;
