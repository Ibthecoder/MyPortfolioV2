// What Google, WhatsApp and browser tabs show for each page.
// scripts/prerender.mjs also builds the sitemap from this list.
export const SITE_URL = "https://oladipupoibrahimv2.netlify.app";

export const pages = {
  "/": {
    title: "Oladipupo Ibrahim | Fullstack Developer in Nigeria",
    description:
      "Oladipupo Ibrahim (Brahim) is a senior fullstack developer and coding instructor in Nigeria, working remotely worldwide with React, Java and Spring Boot.",
  },
  "/about": {
    title: "About Oladipupo Ibrahim | Fullstack Developer",
    description:
      "Meet Oladipupo Ibrahim, a fullstack developer with six years in the field who builds user-friendly applications and teaches others to code.",
  },
  "/project": {
    title: "Projects by Oladipupo Ibrahim",
    description:
      "Websites and web apps built by Oladipupo Ibrahim, including Bealine Group, FarmBridge Commodities and Detty December Recap.",
  },
  "/skills": {
    title: "Skills | Oladipupo Ibrahim",
    description:
      "The tools Oladipupo Ibrahim builds with: React, Next.js, JavaScript, Tailwind CSS, Java, Spring Boot, MySQL and more.",
  },
  "/teaching": {
    title: "Coding Instructor in Nigeria | Oladipupo Ibrahim",
    description:
      "Oladipupo Ibrahim has trained 100+ students in web development and Java at Aptech centres across Lagos, Ogun and Edo State. Watch the classes.",
  },
  "/contact": {
    title: "Contact Oladipupo Ibrahim | Hire a Fullstack Developer",
    description:
      "Need a developer? Contact Oladipupo Ibrahim by email, LinkedIn, X or GitHub.",
  },
};

export const notFound = {
  title: "Page not found | Oladipupo Ibrahim",
  description: "This page doesn’t exist.",
};

export const pageUrl = (path) => SITE_URL + path;
