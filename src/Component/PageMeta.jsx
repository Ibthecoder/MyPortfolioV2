import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { notFound, pages, pageUrl } from "@constant/Seo";

// The first page arrives with its title already in the HTML. This keeps the title
// right when a visitor moves to another page.
const PageMeta = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/(.)\/+$/, "$1");
    const page = pages[path];
    const { title, description } = page || notFound;
    document.title = title;
    document.querySelector('meta[name="description"]').content = description;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && page) canonical.href = pageUrl(path);
  }, [pathname]);
  return null;
};

export default PageMeta;
