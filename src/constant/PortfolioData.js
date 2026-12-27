import {
  htmllogo,
  bootstraplogo,
  tailwindcsslogo,
  springbootlogo,
  javalogo,
  reactlogo,
  csslogo,
  jslogo,
  gitlogo,
  githublogo,
  mysqllogo,
  nextjslogo,
  sanitylogo,
} from "../assets/images/image";
import dettyDecember from "../assets/projects/detty-december-recap.jpg";

export const MenuItems = [
  { name: "Projects", path: "/project" },
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skills" },
  { name: "Teaching", path: "/teaching" },
  { name: "Contact", path: "/contact" },
];

export const SkillsItems = [
  {
    skillsImg: htmllogo,
    skilsTittl: "HTML",
    side: "front",
    skillsWriteup:
      "I write clean, semantic, accessible pages.",
  },
  {
    skillsImg: csslogo,
    skilsTittl: "CSS",
    side: "front",
    skillsWriteup:
      "I design responsive pages that work on every device.",
  },
  {
    skillsImg: jslogo,
    skilsTittl: "JavaScript",
    side: "front",
    skillsWriteup:
      "I build interactive, dynamic pages.",
  },
  {
    skillsImg: javalogo,
    skilsTittl: "Java",
    side: "back",
    skillsWriteup:
      "I develop efficient, secure, scalable applications.",
  },
  {
    skillsImg: bootstraplogo,
    skilsTittl: "Bootstrap",
    side: "front",
    skillsWriteup:
      "I use it for responsive, mobile-friendly pages.",
  },
  {
    skillsImg: tailwindcsslogo,
    skilsTittl: "Tailwind CSS",
    side: "front",
    skillsWriteup:
      "I use it for responsive, mobile-friendly pages.",
  },
  {
    skillsImg: reactlogo,
    skilsTittl: "React",
    side: "front",
    skillsWriteup:
      "I use it for responsive, mobile-friendly web apps.",
  },
  {
    skillsImg: nextjslogo,
    skilsTittl: "Next.js",
    side: "front",
    skillsWriteup:
      "I built the Bealine Group web app with it.",
  },
  {
    skillsImg: springbootlogo,
    skilsTittl: "Spring Boot",
    side: "back",
    skillsWriteup:
      "I build back ends: RESTful APIs, databases, secure and scalable server-side systems.",
  },
  {
    skillsImg: gitlogo,
    skilsTittl: "Git",
    side: "version",
  },
  {
    skillsImg: githublogo,
    skilsTittl: "GitHub",
    side: "version",
  },
  {
    skillsImg: mysqllogo,
    skilsTittl: "MySQL",
    side: "back",
  },
  {
    skillsImg: sanitylogo,
    skilsTittl: "Sanity",
    side: "back",
    skillsWriteup:
      "I used it to manage content on the Bealine Group web app.",
  },
];

// projectGithub is only set where the repository is public and belongs to that project.
export const myProjectList = [
  {
    id: "bealine",
    projectName: "Bealine Group",
    projectLink: "https://www.bealines.com/",
    skillsForTheProject: "Tailwind CSS, Next.js, Sanity, Clerk",
    whatTheProjectSolve:
      "Responsive web app for a Nigerian company in real estate, construction, architectural design, smart energy and concrete production.",
    image:
      "https://res.cloudinary.com/ddd6uszk3/image/upload/v1769893979/Screenshot_2026-01-31_221107_nhzblj.png",
    imageWidth: 1345,
    imageHeight: 620,
  },
  {
    id: "farmbridge",
    projectName: "FarmBridge Commodities",
    projectLink: "https://farmbridgecommodities.com/",
    skillsForTheProject: "Tailwind CSS, React, EmailJS",
    whatTheProjectSolve:
      "Responsive web app for an Alberta-based agro-commodity company, established in 2025, covering trading, international logistics and supply chains.",
    image:
      "https://res.cloudinary.com/ddd6uszk3/image/upload/v1773753372/Screenshot_2026-03-17_at_2.14.44_PM_zbpy38.png",
    imageWidth: 2880,
    imageHeight: 1506,
  },
  {
    id: "detty-december-recap",
    projectName: "Detty December Recap",
    projectLink: "https://detty-december-recap.pages.dev/",
    skillsForTheProject:
      "React, JavaScript, Tailwind CSS, Vite, Mediabunny, Cloudflare Pages",
    whatTheProjectSolve:
      "Pick your December photos and get a short video with your stats and a funny verdict to share. It is free, needs no account, and the video is made in the browser, so photos are never uploaded.",
    image: dettyDecember,
    imageWidth: 2160,
    imageHeight: 1164,
  },
  {
    id: "azure-lodge",
    projectName: "Azure Lodge",
    projectLink: "https://azure-lodge.netlify.app/",
    skillsForTheProject: "HTML, CSS, JavaScript",
    whatTheProjectSolve:
      "A lodging site with clear details, quality images and a simple booking experience for travelers.",
    image:
      "https://res.cloudinary.com/ddd6uszk3/image/upload/v1759561604/Azure-lodge-project_o9fvrs.png",
    imageWidth: 2872,
    imageHeight: 1552,
    projectGithub: "https://github.com/Ibthecoder/Hotel-project",
  },
  {
    id: "portfolio-v1",
    projectName: "Oladipupo Ibrahim V1",
    projectLink: "https://oladipupoibrahimv1.netlify.app/",
    skillsForTheProject: "HTML, CSS, JavaScript",
    image:
      "https://res.cloudinary.com/ddd6uszk3/image/upload/v1759562994/porfolio-v1_t1kpgr.png",
    imageWidth: 2880,
    imageHeight: 1552,
  },
];

const EMAIL = "oladipupoibrahim10@gmail.com";
const mailto = (subject) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export const contact = {
  email: EMAIL,
  hireLink: mailto("Have a Project? Let’s Talk!"),
  mailLink: mailto("Need a Developer? Let’s Talk!"),
  linkedin: "https://www.linkedin.com/in/oladipupo-ibrahim-165404251/",
  twitter: "https://x.com/IBthecoder",
  github: "https://github.com/Ibthecoder",
};
