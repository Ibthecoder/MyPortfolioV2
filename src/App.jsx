import PageLayout from "@Layout/PageLayout";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import { Home, About, Contact, Project, Skills, Teaching, NotFound } from "@/Section";

// eslint-disable-next-line react-refresh/only-export-components
export const routes = createRoutesFromElements(
  <Route path="/" element={<PageLayout />}>
    <Route index element={<Home />} />
    <Route path="about" element={<About />} />
    <Route path="skills" element={<Skills />} />
    <Route path="contact" element={<Contact />} />
    <Route path="project" element={<Project />} />
    <Route path="teaching" element={<Teaching />} />
    <Route path="*" element={<NotFound />} />
  </Route>
);

const router = typeof window === "undefined" ? null : createBrowserRouter(routes);

const App = () => <RouterProvider router={router} />;

export default App;
