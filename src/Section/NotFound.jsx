import { Link } from "react-router-dom";
import { OpenBracket, CloseBracket } from "@Component/Brackets";

const NotFound = () => (
  <section className="container lost">
    <div className="lost__code">
      <OpenBracket className="lost__l" />
      <span aria-hidden="true">404</span>
      <CloseBracket className="lost__r" slash />
    </div>
    <h1>This page doesn’t exist</h1>
    <p className="lead">The link may be wrong, or the page may have moved.</p>
    <div className="links links--btn">
      <Link className="btn btn--primary" to="/" viewTransition>
        Go home
      </Link>
      <Link className="btn" to="/project" viewTransition>
        See my projects
      </Link>
    </div>
  </section>
);

export default NotFound;
