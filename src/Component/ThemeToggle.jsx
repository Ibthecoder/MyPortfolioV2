import { useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

const root = document.documentElement;

const apply = (theme) => {
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content =
    theme === "dark" ? "#0d0d0d" : "#ffffff";
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
};

const ThemeToggle = () => {
  const [theme, setTheme] = useState(root.dataset.theme || "light");
  const next = theme === "dark" ? "light" : "dark";

  const toggle = () => {
    setTheme(next);
    if (!document.startViewTransition) return apply(next);
    root.classList.add("is-theming");
    document
      .startViewTransition(() => apply(next))
      .finished.finally(() => root.classList.remove("is-theming"));
  };

  return (
    <button
      type="button"
      className="icon-btn"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
    >
      {theme === "dark" ? (
        <FiSun size={20} aria-hidden="true" />
      ) : (
        <FiMoon size={20} aria-hidden="true" />
      )}
    </button>
  );
};

export default ThemeToggle;
