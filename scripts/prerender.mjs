// Runs after `vite build`. Writes every page as finished HTML, so search engines and
// link previews can read it without running JavaScript, then writes the sitemap.
import { readFileSync, rmSync, writeFileSync } from "node:fs";

process.env.NODE_ENV = "production";
const { contact, notFound, pages, pageUrl, render, SITE_URL } = await import("../dist-ssr/entry-server.js");

const template = readFileSync("dist/index.html", "utf8");
const escape = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const swap = (html, find, value) => {
  if (!find.test(html)) throw new Error(`index.html no longer has ${find}`);
  return html.replace(find, () => value);
};

const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Oladipupo Ibrahim",
  alternateName: ["Ibrahim Oladipupo", "Brahim", "Ibthecoder"],
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/oladipupo-ibrahim.jpg`,
  jobTitle: "Fullstack Developer",
  description: pages["/"].description,
  homeLocation: { "@type": "Country", name: "Nigeria" },
  knowsAbout: ["Web development", "React", "Next.js", "JavaScript", "Java", "Spring Boot", "Teaching programming"],
  sameAs: [contact.linkedin, contact.twitter, contact.github],
};
const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: "Oladipupo Ibrahim",
  alternateName: "Brahim",
  publisher: { "@id": person["@id"] },
};

const facts = (path) => {
  const graph = [website, person];
  if (path === "/" || path === "/about")
    graph.push({
      "@type": "ProfilePage",
      url: pageUrl(path),
      name: pages[path].title,
      isPartOf: { "@id": website["@id"] },
      mainEntity: { "@id": person["@id"] },
    });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
};

const write = (file, path, { title, description }, real = true) => {
  let html = template;
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`);
  html = swap(html, /<meta\s+name="description"\s+content="[^"]*"\s*\/>/, `<meta name="description" content="${escape(description)}" />`);
  html = swap(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escape(title)}" />`);
  html = swap(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${escape(description)}" />`);
  const extra = real
    ? `<link rel="canonical" href="${pageUrl(path)}" />
    <meta property="og:url" content="${pageUrl(path)}" />
    <script type="application/ld+json">${facts(path)}</script>`
    : `<meta name="robots" content="noindex" />`;
  html = swap(html, /<\/head>/, `  ${extra}\n  </head>`);
  html = swap(html, /<div id="root"><\/div>/, `<div id="root">${render(path)}</div>`);
  writeFileSync(`dist/${file}`, html);
};

for (const [path, page] of Object.entries(pages))
  write(path === "/" ? "index.html" : `${path.slice(1)}.html`, path, page);
write("404.html", "/404", notFound, false);

writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(pages).map((path) => `  <url><loc>${pageUrl(path)}</loc></url>`).join("\n")}
</urlset>
`
);
rmSync("dist-ssr", { recursive: true });
console.log(`Wrote ${Object.keys(pages).length} pages, 404.html and sitemap.xml`);
