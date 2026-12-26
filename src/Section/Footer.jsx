import { Link } from "react-router-dom";
import { contact, MenuItems } from "@constant/PortfolioData";

const profiles = [
  ["LinkedIn", contact.linkedin],
  ["Twitter", contact.twitter],
  ["GitHub", contact.github],
];

const Footer = () => (
  <footer className="container foot">
    <div>
      <Link to="/" className="mark" aria-label="Brahim, home" viewTransition>
        <i>&lt;</i> Brahim <i>/&gt;</i>
      </Link>
      <p>The studio of Oladipupo Ibrahim, fullstack developer in Nigeria</p>
    </div>
    <ul>
      {MenuItems.map(({ name, path }) => (
        <li key={path}>
          <Link to={path} viewTransition>
            {name}
          </Link>
        </li>
      ))}
    </ul>
    <ul>
      {profiles.map(([name, href]) => (
        <li key={name}>
          <a href={href} target="_blank" rel="noopener noreferrer">
            {name}
          </a>
        </li>
      ))}
      <li>
        <a href={contact.mailLink}>Email</a>
      </li>
    </ul>
  </footer>
);

export default Footer;
