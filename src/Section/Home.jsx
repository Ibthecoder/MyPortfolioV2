import { Link } from "react-router-dom";
import HeroScene from "@Component/HeroScene";
import BothSides from "@Component/BothSides";
import Close from "@Component/Close";
import ProjectFacts from "@Component/ProjectFacts";
import Shot from "@Component/Shot";
import { myProjectList } from "@constant/PortfolioData";
import desk from "../assets/images/desk.jpg";

const byId = (id) => myProjectList.find((project) => project.id === id);
const lead = byId("bealine");
const picks = [byId("farmbridge"), byId("azure-lodge")];

const Home = () => (
  <>
    <HeroScene project={lead} />

    <section className="container section">
      <div className="head">
        <h2>More selected work</h2>
        <Link className="link" to="/project" viewTransition>
          All {myProjectList.length} projects
        </Link>
      </div>
      <div className="picks">
        {picks.map((project) => (
          <article key={project.id} className="pick">
            <Shot project={project} sizes="(min-width: 60rem) 62vw, 92vw" framed />
            <div>
              <h3>{project.projectName}</h3>
              <p>{project.whatTheProjectSolve}</p>
              <ProjectFacts project={project} />
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="container section">
      <div className="head head--stack">
        <h2>I build what people see, and what makes it work</h2>
        <p>
          Press Book. Each step lights up beside the Java that does it. This is
          a small simulation with a made-up room, not a client’s code.
        </p>
      </div>
      <BothSides />
    </section>

    <section className="container section studio">
      <img
        src={desk}
        width="706"
        height="1280"
        loading="lazy"
        alt="Oladipupo Ibrahim at a desk, working on a laptop"
      />
      <div>
        <h2>
          Six years of turning complex business requirements into elegant,
          maintainable code.
        </h2>
        <p>
          You work with one person from the first conversation to launch, and
          after it. I’ve also trained over 100 students to code.
        </p>
        <div className="links">
          <Link className="link" to="/about" viewTransition>
            How I work
          </Link>
          <Link className="link" to="/about#teaching" viewTransition>
            Watch me teach
          </Link>
        </div>
      </div>
    </section>

    <Close />
  </>
);

export default Home;
