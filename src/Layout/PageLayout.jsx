import { useEffect } from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";
import PageMeta from "@Component/PageMeta";
import Nav from "@Component/Nav";
import Footer from "@Section/Footer";

// While a view transition plays, the browser sends every click to <html>.
// End the transition and pass the click on, so the page never feels stuck.
const passClickThrough = (event) => {
  const transition = document.activeViewTransition;
  if (event.target !== document.documentElement || !transition) return;
  transition.skipTransition();
  transition.finished.finally(() =>
    document
      .elementFromPoint(event.clientX, event.clientY)
      ?.closest("a, button")
      ?.click()
  );
};

const PageLayout = () => {
  useEffect(() => {
    document.addEventListener("click", passClickThrough);
    return () => document.removeEventListener("click", passClickThrough);
  }, []);

  return (
    <>
      <PageMeta />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  );
};

export default PageLayout;
