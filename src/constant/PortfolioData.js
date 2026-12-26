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
} from "../assets/images/image";

export const MenuItems = [
  { name: "Projects", path: "/project" },
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skills" },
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
];

// projectGithub is only set where the repository is public and belongs to that project.
// A project without a projectLink is shown as offline (its domain has expired).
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
    id: "gohar-abbas",
    projectName: "Gohar Abbas Technical Services",
    skillsForTheProject: "Tailwind CSS, React",
    whatTheProjectSolve:
      "Responsive website for a Dubai company offering AC installation, painting and electrical work for homes and businesses.",
    image:
      "https://res.cloudinary.com/ddd6uszk3/image/upload/v1759562012/goharabbasproject_dqermj.png",
    imageWidth: 2880,
    imageHeight: 1366,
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
    id: "jeed-logistics",
    projectName: "Jeed Logistics",
    skillsForTheProject: "Tailwind CSS, React",
    whatTheProjectSolve:
      "Responsive website for a consulting firm in fleet and real estate management.",
    image:
      "https://res.cloudinary.com/ddd6uszk3/image/upload/v1759562661/jeed-project_oqfqi0.png",
    imageWidth: 2880,
    imageHeight: 1636,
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
