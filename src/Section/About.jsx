import { useState } from "react";
import { Link } from "react-router-dom";
import ClassEntry from "@Component/ClassEntry";
import Close from "@Component/Close";
import { OpenBracket, CloseBracket } from "@Component/Brackets";
import { classes } from "@constant/Classes";
import portrait from "../assets/images/portrait.jpg";

const steps = [
  {
    title: "Discover & Plan",
    text: "Every great project starts with an idea. I take time to understand business needs, analyze requirements and plan the best way forward.",
  },
  {
    title: "Design & Build",
    text: "I write clean, maintainable code and craft intuitive user experiences that are efficient, responsive and user-friendly.",
  },
  {
    title: "Deploy & Evolve",
    text: "A project doesn’t end after launch. I refine it based on feedback and keep it efficient.",
  },
];

const LatestClass = () => {
  const [playing, setPlaying] = useState(false);
  return (
    <section className="container section" id="teaching">
      <div className="head">
        <h2>I also teach</h2>
        <Link className="link" to="/teaching" viewTransition>
          See all my classes
        </Link>
      </div>
      <ClassEntry
        item={classes[0]}
        heading="h3"
        playing={playing}
        onPlay={() => setPlaying(true)}
        onEnd={() => setPlaying(false)}
      />
    </section>
  );
};

const About = () => (
  <>
    <section className="container page about">
      <div>
        <h1>Brahim is Oladipupo Ibrahim</h1>
        <p className="lead">
          Fullstack developer with six years in the field, building efficient,
          user-friendly applications and teaching others to do the same.
        </p>
      </div>
      <figure className="portrait">
        <OpenBracket bold className="portrait__l" />
        <img
          src={portrait}
          width="720"
          height="1280"
          alt="Oladipupo Ibrahim in a striped shirt, looking at the camera"
        />
        <CloseBracket bold className="portrait__r" />
      </figure>
    </section>

    <section className="container section steps">
      <h2>How I work</h2>
      <ol>
        {steps.map(({ title, text }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
    <LatestClass />
    <Close />
  </>
);

export default About;
