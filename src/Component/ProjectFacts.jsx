import PropTypes from "prop-types";
import { FiArrowUpRight } from "react-icons/fi";

const ProjectFacts = ({ project }) => (
  <>
    <p className="meta">Built with {project.skillsForTheProject}</p>
    <div className="links">
      {project.projectLink ? (
        <a className="link" href={project.projectLink} target="_blank" rel="noopener noreferrer">
          Visit {project.projectName} <FiArrowUpRight aria-hidden="true" />
        </a>
      ) : (
        <span className="meta">Offline, the domain has expired</span>
      )}
      {project.projectGithub && (
        <a
          className="link"
          href={project.projectGithub}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.projectName} code on GitHub`}
        >
          See the code <FiArrowUpRight aria-hidden="true" />
        </a>
      )}
    </div>
  </>
);

ProjectFacts.propTypes = { project: PropTypes.object.isRequired };

export default ProjectFacts;
