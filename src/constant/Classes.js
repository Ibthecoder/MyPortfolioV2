import beninVideo from "../assets/teaching/benin-2026.mp4";
import beninPoster from "../assets/teaching/benin-2026.jpg";
import roomVideo from "../assets/teaching/class-2025.mp4";
import roomPoster from "../assets/teaching/class-2025.jpg";
import decemberVideo from "../assets/teaching/akowonjo-december.mp4";
import decemberPoster from "../assets/teaching/akowonjo-december.jpg";
import augustVideo from "../assets/teaching/akowonjo-august.mp4";
import augustPoster from "../assets/teaching/akowonjo-august.jpg";

// Every fact here comes from Brahim or from the LinkedIn post it links to.
export const classes = [
  {
    id: "benin",
    title: "More than six groups in Benin",
    text: "I was transferred to Benin to train students there, and taught more than six groups. This is the last of them.",
    place: "Aptech, Benin City, Edo State",
    date: "2026",
    video: beninVideo,
    poster: beninPoster,
    alt: "Brahim teaching a class in Benin, seated among students with laptops",
    seconds: 20,
  },
  {
    id: "december-2025",
    title: "A full room, coding along",
    text: "Students code along on their own laptops while I teach from the front with the projector.",
    place: "Aptech Computer Education",
    date: "December 2025",
    video: roomVideo,
    poster: roomPoster,
    alt: "Brahim teaching a full class of students working on laptops",
    seconds: 94,
  },
  {
    id: "december",
    title: "Four groups in one year",
    text: "I joined Aptech Akowonjo as an instructor in July 2024 and taught four groups of around 10 students that year. This is one of those sessions.",
    place: "Aptech Akowonjo, Lagos",
    date: "December 2024",
    post: "https://lnkd.in/p/eN_iheQg",
    video: decemberVideo,
    poster: decemberPoster,
    alt: "Brahim teaching a class at Aptech Akowonjo, with code on the projector",
    seconds: 56,
  },
  {
    id: "august",
    title: "Students write code in class",
    text: "I teach HTML, CSS, Bootstrap, JavaScript and Java. The classes are interactive and practical, so students leave able to build.",
    place: "Aptech Akowonjo, Lagos",
    date: "August 2024",
    post: "https://lnkd.in/p/euEmK3K8",
    video: augustVideo,
    poster: augustPoster,
    alt: "Brahim pointing at CSS code on the projector during a class",
    seconds: 57,
  },
];
