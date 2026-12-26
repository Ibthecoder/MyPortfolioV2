import { useEffect, useRef, useState } from "react";
import Close from "@Component/Close";
import ProjectFacts from "@Component/ProjectFacts";
import Shot from "@Component/Shot";
import { OpenBracket, CloseBracket } from "@Component/Brackets";
import { myProjectList } from "../constant/PortfolioData";

const Project = () => {
  const [[active, previous], setView] = useState([0, 0]);
  const listRef = useRef(null);

  // The project crossing the middle of the screen is the one in the viewer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = Number(entry.target.dataset.index);
          setView((view) => (view[0] === index ? view : [index, view[0]]));
        }),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    [...listRef.current.children].forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const state = (index) =>
    index === active ? "is-active" : index === previous ? "is-previous" : "";

  return (
    <>
      <div className="container page">
        <h1>Projects</h1>
        <div className="works">
          <div className="works__list" ref={listRef}>
            {myProjectList.map((project, index) => (
              <article
                key={project.id}
                id={project.id}
                data-index={index}
                className={`work ${state(index)}`}
              >
                <Shot project={project} sizes="92vw" eager={index === 0} />
                <h2>{project.projectName}</h2>
                {project.whatTheProjectSolve && <p>{project.whatTheProjectSolve}</p>}
                <ProjectFacts project={project} />
              </article>
            ))}
          </div>
          <div className="viewer" aria-hidden="true">
            <div className="viewer__in">
              <div className="viewer__stage">
                {myProjectList.map((project, index) => (
                  <div key={project.id} className={`viewer__item ${state(index)}`}>
                    <Shot project={project} sizes="(min-width: 60rem) 56vw, 1px" eager />
                  </div>
                ))}
                <OpenBracket bold className="viewer__l" />
                <CloseBracket bold className="viewer__r" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Close />
    </>
  );
};

export default Project;
