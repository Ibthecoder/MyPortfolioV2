import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { FiArrowUpRight, FiPlay } from "react-icons/fi";
import { OpenBracket, CloseBracket } from "@Component/Brackets";
import latestVideo from "../assets/teaching/class-2025.mp4";
import latestPoster from "../assets/teaching/class-2025.jpg";
import decemberVideo from "../assets/teaching/akowonjo-december.mp4";
import decemberPoster from "../assets/teaching/akowonjo-december.jpg";
import augustVideo from "../assets/teaching/akowonjo-august.mp4";
import augustPoster from "../assets/teaching/akowonjo-august.jpg";
import joju1 from "../assets/teaching/joju-1.jpg";
import joju2 from "../assets/teaching/joju-2.jpg";
import joju3 from "../assets/teaching/joju-3.jpg";

const clock = (seconds) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

// Every fact here comes from Brahim or from the LinkedIn post it links to.
const classes = [
  {
    id: "latest",
    title: "A full room, a year later",
    text: "Students code along on their own laptops while I teach from the front with the projector.",
    place: "Aptech Computer Education",
    date: "December 2025",
    video: latestVideo,
    poster: latestPoster,
    alt: "Brahim teaching a full class of students working on laptops",
    seconds: 94,
  },
  {
    id: "december",
    title: "Four groups in one year",
    text: "I joined Aptech Akowonjo as an instructor in July 2024 and taught four groups of around 10 students that year. This is one of those sessions.",
    place: "Aptech Akowonjo, Lagos",
    date: "December 2024",
    post: "https://lnkd.in/p/eN_iheQg",
    video: decemberVideo,
    poster: decemberPoster,
    alt: "Brahim teaching a class at Aptech Akowonjo, with code on the projector",
    seconds: 56,
  },
  {
    id: "august",
    title: "Students write code in class",
    text: "I teach HTML, CSS, Bootstrap, JavaScript and Java. The classes are interactive and practical, so students leave able to build.",
    place: "Aptech Akowonjo, Lagos",
    date: "August 2024",
    post: "https://lnkd.in/p/euEmK3K8",
    video: augustVideo,
    poster: augustPoster,
    alt: "Brahim pointing at CSS code on the projector during a class",
    seconds: 57,
  },
];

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

const ClassVideo = ({ item, playing, onPlay, onEnd }) => {
  const ref = useRef(null);

  // The button that had focus is gone once the player opens
  useEffect(() => {
    if (playing) ref.current?.focus({ preventScroll: true });
  }, [playing]);

  return (
    <figure className="shot shot--framed">
      <div className="shot__view class__view">
        {playing ? (
          <video
            ref={ref}
            src={item.video}
            poster={item.poster}
            aria-label={item.alt}
            controls
            autoPlay
            playsInline
            onEnded={onEnd}
          />
        ) : (
          <button
            type="button"
            className="class__play"
            onClick={onPlay}
            aria-label={`Play video: ${item.title}, ${item.seconds} seconds`}
          >
            <img src={item.poster} alt={item.alt} width="1280" height="720" loading="lazy" />
            <span className="class__cue">
              <FiPlay aria-hidden="true" /> Watch the class
              <span>{clock(item.seconds)}</span>
            </span>
          </button>
        )}
      </div>
      <OpenBracket className="shot__l" />
      <CloseBracket className="shot__r" />
    </figure>
  );
};

ClassVideo.propTypes = {
  item: PropTypes.object.isRequired,
  playing: PropTypes.bool.isRequired,
  onPlay: PropTypes.func.isRequired,
  onEnd: PropTypes.func.isRequired,
};

const Teaching = () => {
  // One video at a time
  const [playing, setPlaying] = useState(null);

  return (
    <section className="container section teaching" id="teaching">
      <div className="head head--stack">
        <h2>I’ve trained over 100 students to code</h2>
        <p className="lead">
          I teach web development and Java at Aptech Computer Education, in
          centres across Lagos and Ogun State.
        </p>
      </div>

      <div className="picks">
        {classes.map((item) => (
          <article key={item.id} className="pick">
            <ClassVideo
              item={item}
              playing={playing === item.id}
              onPlay={() => setPlaying(item.id)}
              onEnd={() => setPlaying(null)}
            />
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <p className="meta">
                {item.place}. {item.date}
              </p>
              {item.post && <PostLink href={item.post} about={item.title} />}
            </div>
          </article>
        ))}

        <article className="joju">
          <div className="joju__photos">
            <img src={joju1} alt="Brahim explaining Java code on a wall screen" width="1170" height="878" loading="lazy" />
            <img src={joju2} alt="Brahim pointing at code while students follow on laptops" width="800" height="600" loading="lazy" />
            <img src={joju3} alt="Brahim writing on the whiteboard in front of a Java class" width="800" height="600" loading="lazy" />
          </div>
          <div className="joju__text">
            <h3>Where I started teaching</h3>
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
    </section>
  );
};

export default Teaching;
