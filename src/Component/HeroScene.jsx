import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { OpenBracket, CloseBracket } from "@Component/Brackets";
import ScanMeBtn from "@Component/ScanMeBtn";
import Shot from "@Component/Shot";

// The wordmark fills the screen. Scrolling lifts the name out, and the brackets
// part to open the lead project between them.
const HeroScene = ({ project }) => {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  // The built HTML has the moving version, so switch only after the page has started.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const still = ready && reduced;
  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const wordY = useTransform(p, [0.02, 0.3], ["0%", "-115%"]);
  const introOpacity = useTransform(p, [0, 0.16], [1, 0]);
  const introVisibility = useTransform(p, (v) => (v > 0.16 ? "hidden" : "visible"));
  const markY = useTransform(p, [0.02, 0.36], ["0svh", "7svh"]);
  const clipPath = useTransform(p, [0.08, 0.36], ["inset(50% 0% 50% 0%)", "inset(0% 0% 0% 0%)"]);
  const scale = useTransform(p, [0.3, 0.74], [0.54, 1]);
  const left = useTransform(p, [0.3, 0.74], ["0vw", "-24vw"]);
  const right = useTransform(p, [0.3, 0.74], ["0vw", "24vw"]);
  const captionOpacity = useTransform(p, [0.7, 0.82], [0, 1]);
  const captionVisibility = useTransform(p, (v) => (v < 0.7 ? "hidden" : "visible"));
  const on = (style) => (still ? undefined : style);

  return (
    <section ref={ref} className={still ? "scene scene--still" : "scene"}>
      <div className="scene__pin">
        <motion.div className="scene__mark" aria-hidden="true" style={on({ y: markY })}>
          <motion.span style={on({ x: left })}>
            <OpenBracket className="scene__l" />
          </motion.span>
          <span className="scene__word">
            <motion.span style={on({ y: wordY })}>Brahim</motion.span>
          </span>
          <motion.span style={on({ x: right })}>
            <CloseBracket slash className="scene__r" />
          </motion.span>
        </motion.div>

        <motion.div
          className="container scene__intro"
          style={on({ opacity: introOpacity, visibility: introVisibility })}
        >
          <h1>Oladipupo Ibrahim, senior fullstack developer</h1>
          <div>
            <p>
              Brahim is my one-person studio, based in Nigeria and working
              remotely worldwide.
            </p>
            <div className="links links--btn">
              <ScanMeBtn />
              <Link className="btn" to="/project" viewTransition>
                See the projects
              </Link>
            </div>
          </div>
        </motion.div>

        <div className="scene__work">
          <motion.div className="scene__shot" style={on({ clipPath, scale })}>
            <Shot project={project} sizes="92vw" eager />
          </motion.div>
          <motion.div
            className="scene__caption"
            style={on({ opacity: captionOpacity, visibility: captionVisibility })}
          >
            <h2>{project.projectName}</h2>
            <p>{project.whatTheProjectSolve}</p>
            <a className="link" href={project.projectLink} target="_blank" rel="noopener noreferrer">
              Visit the site <FiArrowUpRight aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

HeroScene.propTypes = { project: PropTypes.object.isRequired };

export default HeroScene;
