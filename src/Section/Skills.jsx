import Close from "@Component/Close";
import { SkillsItems } from "../constant/PortfolioData";

const groups = [
  ["front", "Front end"],
  ["back", "Back end"],
  ["version", "Version control"],
];

const Skills = () => (
  <>
    <div className="container page">
      <h1>Skills</h1>
      {groups.map(([side, title]) => (
        <section key={side} className="skills">
          <h2>{title}</h2>
          <ul>
            {SkillsItems.filter((skill) => skill.side === side).map((skill) => (
              <li key={skill.skilsTittl}>
                <span className="skills__logo">
                  <img src={skill.skillsImg} alt="" width="32" height="32" />
                </span>
                <h3 className="tag">{skill.skilsTittl}</h3>
                {skill.skillsWriteup && <p>{skill.skillsWriteup}</p>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
    <Close />
  </>
);

export default Skills;
