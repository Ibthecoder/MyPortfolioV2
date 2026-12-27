import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { routes } from "./App";
import { contact } from "./constant/PortfolioData";
import { notFound, pages, pageUrl, SITE_URL } from "./constant/Seo";

export { contact, notFound, pages, pageUrl, SITE_URL };

export const render = (path) =>
  renderToString(
    <StrictMode>
      <RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />
    </StrictMode>
  );
