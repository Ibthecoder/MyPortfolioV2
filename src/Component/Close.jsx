import { Link } from "react-router-dom";
import { OpenBracket, CloseBracket } from "@Component/Brackets";
import ScanMeBtn from "@Component/ScanMeBtn";

const Close = () => (
  <section className="field close">
    <OpenBracket bold className="close__l" />
    <div className="container">
      <h2>Let’s build something that scales.</h2>
      <div className="links links--btn">
        <ScanMeBtn />
        <Link className="btn" to="/contact" viewTransition>
          Other ways to reach me
        </Link>
      </div>
    </div>
    <CloseBracket bold className="close__r" />
  </section>
);

export default Close;
