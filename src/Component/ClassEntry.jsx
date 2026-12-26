import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { FiPlay } from "react-icons/fi";
import { OpenBracket, CloseBracket } from "@Component/Brackets";
import PostLink from "@Component/PostLink";

const clock = (seconds) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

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
      <OpenBracket bold className="shot__l" />
      <CloseBracket bold className="shot__r" />
    </figure>
  );
};

ClassVideo.propTypes = {
  item: PropTypes.object.isRequired,
  playing: PropTypes.bool.isRequired,
  onPlay: PropTypes.func.isRequired,
  onEnd: PropTypes.func.isRequired,
};

const ClassEntry = ({ item, playing, onPlay, onEnd, heading: Heading = "h2" }) => (
  <article className="pick">
    <ClassVideo item={item} playing={playing} onPlay={onPlay} onEnd={onEnd} />
    <div>
      <Heading className="class__title">{item.title}</Heading>
      <p>{item.text}</p>
      <p className="meta">
        {item.place}. {item.date}
      </p>
      {item.post && <PostLink href={item.post} about={item.title} />}
    </div>
  </article>
);

ClassEntry.propTypes = { ...ClassVideo.propTypes, heading: PropTypes.string };

export default ClassEntry;
