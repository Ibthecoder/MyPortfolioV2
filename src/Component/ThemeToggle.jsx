import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

const apply = (theme) => {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content =
    theme === "dark" ? "#0d0d0d" : "#ffffff";
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
};

const ThemeToggle = () => {
  const [theme, setTheme] = useState("light");
  // The page is built in light mode; index.html has already set the saved theme.
  useEffect(() => setTheme(document.documentElement.dataset.theme || "light"), []);
  const next = theme === "dark" ? "light" : "dark";

  const toggle = () => {
    const root = document.documentElement;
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
