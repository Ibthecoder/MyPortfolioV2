import { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { MenuItems } from "@constant/PortfolioData";
import { OpenBracket, CloseBracket } from "@Component/Brackets";
import ThemeToggle from "@Component/ThemeToggle";
import ScanMeBtn from "@Component/ScanMeBtn";

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const closeMenu = () => setIsOpen(false);

  // Close the menu on an outside click or Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event) => {
      if (!menuRef.current?.contains(event.target)) closeMenu();
    };
    const handleKey = (event) => {
      if (event.key !== "Escape") return;
      closeMenu();
      toggleRef.current?.focus();
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen]);

  return (
    <header className="site" ref={menuRef}>
      <nav aria-label="Main" className="container site__bar">
        <Link
          to="/"
          className="mark"
          aria-label="Brahim, home"
          onClick={closeMenu}
          viewTransition
        >
          <i>&lt;</i> Brahim <i>/&gt;</i>
        </Link>
        <div id="site-menu" className={`site__menu ${isOpen ? "is-open" : ""}`}>
          <ul className="site__links">
            {MenuItems.map(({ name, path }, i) => (
              <li key={path} style={{ "--i": i }}>
                <NavLink to={path} className="tag" onClick={closeMenu} viewTransition>
                  {name}
                </NavLink>
              </li>
            ))}
          </ul>
          <OpenBracket className="site__l" />
          <CloseBracket className="site__r" />
        </div>
        <div className="site__tools">
          <ThemeToggle />
          <ScanMeBtn />
          <button
            ref={toggleRef}
            type="button"
            className="icon-btn site__toggle"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="site-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="12" x2="21" y2="12" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Nav;
