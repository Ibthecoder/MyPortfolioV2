import { useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy, FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";
import { contact } from "@constant/PortfolioData";

const channels = [
  {
    name: "LinkedIn",
    note: "oladipupo-ibrahim",
    href: contact.linkedin,
    Icon: FiLinkedin,
  },
  {
    name: "Twitter",
    note: "@IBthecoder",
    href: contact.twitter,
    Icon: FiTwitter,
  },
  { name: "GitHub", note: "Ibthecoder", href: contact.github, Icon: FiGithub },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address is on the page as text and as a link.
    }
  };

  return (
    <section className="field contact">
      <div className="container">
        <h1>Need a developer? Let’s talk.</h1>
        <div className="contact__mail">
          <a href={contact.mailLink}>{contact.email}</a>
          <button type="button" className="btn" onClick={copy}>
            {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
            <span role="status">{copied ? "Copied" : "Copy address"}</span>
          </button>
        </div>
        <ul className="contact__list">
          {channels.map(({ name, note, href, Icon }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <Icon size={22} aria-hidden="true" />
                <span className="tag">{name}</span>
                <span className="contact__note">{note}</span>
                <FiArrowUpRight size={22} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
export default Contact;
