import { useEffect, useState } from "react";
import { FiCheck, FiMinus, FiPlus } from "react-icons/fi";

// A demonstration, not client work: the room and rate are made up, and the
// request is played out in the browser.
const room = { id: 2, rate: 75 };

const code = [
  '@PostMapping("/bookings")',
  "@ResponseStatus(HttpStatus.CREATED)",
  "Booking reserve(@RequestBody BookingRequest req) {",
  "  Room room = rooms.findById(req.roomId())",
  "      .orElseThrow();",
  "  int total = room.rate() * req.nights();",
  "  return bookings.save(",
  "      new Booking(room, req.nights(), total));",
  "}",
];
// Lines lit at each step, matching the plain-English step beside them
const lit = [[], [0, 1, 2], [3, 4], [5], [6, 7], []];
const DONE = 5;

const BothSides = () => {
  const [nights, setNights] = useState(3);
  const [step, setStep] = useState(0);
  const total = room.rate * nights;
  const stay = `${nights} ${nights === 1 ? "night" : "nights"}`;
  const busy = step > 0 && step < DONE;

  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => setStep(step + 1), 1100);
    return () => clearTimeout(timer);
  }, [busy, step]);

  const pickNights = (value) => {
    setNights(value);
    setStep(0);
  };

  const story = [
    "Your customer presses Book",
    "The website finds the room",
    `It works out the price: ${stay} at $${room.rate} is $${total}`,
    "It saves the booking and confirms it",
  ];

  return (
    <div className="sides">
      <form
        className="sides__front"
        onSubmit={(event) => {
          event.preventDefault();
          if (!busy) setStep(1);
        }}
      >
        <h3>What happens, in plain English</h3>
        <ol className="story">
          {story.map((text, i) => {
            const now = step === i + 1;
            const past = step > i + 1;
            return (
              <li
                key={i}
                className={now ? "is-now" : past ? "is-past" : ""}
                aria-current={now ? "step" : undefined}
              >
                <span className="story__n" aria-hidden="true">
                  {past ? <FiCheck /> : i + 1}
                </span>
                {text}
              </li>
            );
          })}
        </ol>
        <div className="sides__row">
          <span id="nights-label">Nights</span>
          <div className="stepper" role="group" aria-labelledby="nights-label">
            <button
              type="button"
              className="icon-btn"
              aria-label="One night less"
              disabled={nights === 1}
              onClick={() => pickNights(nights - 1)}
            >
              <FiMinus aria-hidden="true" />
            </button>
            <output>{nights}</output>
            <button
              type="button"
              className="icon-btn"
              aria-label="One night more"
              disabled={nights === 14}
              onClick={() => pickNights(nights + 1)}
            >
              <FiPlus aria-hidden="true" />
            </button>
          </div>
        </div>
        <button type="submit" className="btn btn--primary" aria-disabled={busy}>
          {busy ? "Booking" : step === DONE ? "Book again" : `Book for $${total}`}
        </button>
        <p className="sides__status" role="status">
          {step === DONE ? `Booked: ${stay} for $${total}.` : ""}
        </p>
      </form>

      <div className="sides__back">
        <h3>The code I write to do it</h3>
        <pre tabIndex={0} aria-label="Spring Boot controller for the booking">
          <code>
            {code.map((line, i) => (
              <span key={line} className={lit[step].includes(i) ? "is-lit" : ""}>
                {line}
              </span>
            ))}
          </code>
        </pre>
        <dl>
          <div>
            <dt>Request</dt>
            <dd>{`{ "roomId": ${room.id}, "nights": ${nights} }`}</dd>
          </div>
          <div>
            <dt>Response</dt>
            <dd className={step === DONE ? "is-done" : ""}>
              {step === DONE
                ? `201 { "nights": ${nights}, "total": ${total} }`
                : busy
                  ? "Working"
                  : "Press Book to send it"}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
};

export default BothSides;
