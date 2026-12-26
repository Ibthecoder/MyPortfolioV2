import { useState } from "react";
import ClassEntry from "@Component/ClassEntry";
import Close from "@Component/Close";
import PostLink from "@Component/PostLink";
import { classes } from "@constant/Classes";
import joju1 from "../assets/teaching/joju-1.jpg";
import joju2 from "../assets/teaching/joju-2.jpg";
import joju3 from "../assets/teaching/joju-3.jpg";

const Teaching = () => {
  // One video at a time
  const [playing, setPlaying] = useState(null);

  return (
    <>
      <div className="container page teaching">
        <div className="head head--stack">
          <h1>I’ve trained 100+ students to code</h1>
          <p className="lead">
            I teach web development and Java at Aptech Computer Education, in
            centres across Lagos, Ogun and Edo State.
          </p>
        </div>

        <div className="picks">
          {classes.map((item) => (
            <ClassEntry
              key={item.id}
              item={item}
              playing={playing === item.id}
              onPlay={() => setPlaying(item.id)}
              onEnd={() => setPlaying(null)}
            />
          ))}

          <article className="joju">
            <div className="joju__photos">
              <img src={joju1} alt="Brahim explaining Java code on a wall screen" width="1170" height="878" loading="lazy" />
              <img src={joju2} alt="Brahim pointing at code while students follow on laptops" width="800" height="600" loading="lazy" />
              <img src={joju3} alt="Brahim writing on the whiteboard in front of a Java class" width="800" height="600" loading="lazy" />
            </div>
            <div className="joju__text">
              <h2 className="class__title">Where I started teaching</h2>
              <div>
                <p>
                  I taught Java to software engineering students during my
                  six-month internship.
                </p>
                <p className="meta">Aptech Joju, Ogun State. January 2024</p>
                <PostLink href="https://lnkd.in/p/eU3jrhRd" about="Where I started teaching" />
              </div>
            </div>
          </article>
        </div>

        <blockquote className="teaching__quote">
          <p>
            “While I can guide you through the fundamentals, the real growth comes
            from your own exploration.”
          </p>
          <footer>What I tell every class</footer>
        </blockquote>
      </div>
      <Close />
    </>
  );
};

export default Teaching;
