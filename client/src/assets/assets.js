import myImage from "./sohel.png";
import ngoConnect from "./ngoConnect.png";
import Imagify from "./Imagify.png";
import Grocery from "./Grocery.png";
import Rejouice from "./Rejouice.png";
import cyberCerti from "./cyber-certi.pdf";
import webDevCerti from "./WEB-DEVELOPMENT.pdf";
import javaCerti from "./JAVA + DSA.pdf";
import myResume from "./Sohel Shaikh Full-Stack Developer.pdf";
import eduSync from "./EduSync.png";
import internshipCerti from "./Internship Certificate.pdf";
import researchPaper from "./Research Paper.pdf";

export const Resume = myResume;
export const profileImage = myImage;
export const location = "Pune, Maharashtra, India";

export const homePageData = {
  totalProject: 5,
  totalCertification: 5,
  technologiesMastered: 15,
  hoursOfCoding: 1000,
  yearsOfExperience: 3,
};

export const skills = [
  { name: "HTML", level: 90, color: "#E34F26" },
  { name: "CSS", level: 85, color: "#1572B6" },
  { name: "JavaScript", level: 80, color: "#F7DF1E" },
  { name: "GSAP", level: 75, color: "#88CE02" },
  { name: "Core Java", level: 80, color: "#007396" },
  { name: "React", level: 75, color: "#61DAFB" },
  { name: "Node js", level: 78, color: "#88CE02" },
];

export const recentProject = [
  {
    _id: "1",
    title: "EduSync",
    description:
      "A full-stack educational platform for NGO scholarship management, digital learning programs, and community education initiatives with real-time features and communication systems.",
    image: eduSync,
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express js",
      "JWT",
      "Socket.io",
      "Nodemailer",
      "Cloudinary",
      "Razorpay",
      "MongoDB",
      "JavaScript",
    ],
    difficulty: "hard",
    liveLink: "https://edu-sync-two-zeta.vercel.app/",
    githubLink: "https://github.com/Sohel1919/CareSync",
  },
  {
    _id: "2",
    title: "NgoConnect",
    description:
      "A full-stack ngo-connect application with role based  authentication, admin dashboard, and payment implementation.",
    image: ngoConnect,
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express js",
      "JWT",
      "Cloudinary",
      "Razorpay",
      "MongoDB",
      "JavaScript",
    ],
    difficulty: "hard",
    liveLink: "https://ngo-connect-navy.vercel.app/",
    githubLink: "https://github.com/Sohel1919/NGO_CONNECT",
  },
  {
    _id: "3",
    title: "Imagify Text-to-image-generator",
    description:
      "Imagify is an AI-powered image generator that transforms text prompts into stunning visuals with just one click. ",
    image: Imagify,
    technologies: [
      "React",
      "MongoDB",
      "Node.js",
      "Express js",
      "JWT",
      "Cloudinary",
      "Razorpay",
      "JavaScript",
      "Tailwind CSS",
    ],
    difficulty: "hard",
    liveLink: "https://imagify-client-flax.vercel.app/",
    githubLink: "https://github.com/Sohel1919/Imagify",
  },
];

export const recentCertifications = [
  {
    title: "Full Stack Web Development",
    issuer: "Apna College",
    date: "2025",
    description:
      "Successfully completed the Delta (Full Stack Web Development) course from Apna College, gaining hands-on experience in modern web development technologies.",
    link: webDevCerti,
  },
  {
    title: "MERN Stack Web Development Internship",
    issuer: "PSK Technologies Pvt. Ltd.",
    date: "July 2025 – September 2025",
    description:
      "Successfully completed a MERN Stack Web Development internship at PSK Technologies Pvt. Ltd., Nagpur. Worked in the IT Department and successfully developed the NGO Connect client project using the MERN stack, demonstrating strong coding and full-stack development skills.",
    link: internshipCerti,
    icon: "🧑‍💻",
  },
  {
    title: "Research Paper Publication – NGO Connect",
    issuer:
      "International Journal of Advanced Research in Science, Communication and Technology (IJARSCT)",
    date: "November 2025",
    description:
      'Published a research paper titled NGO Connect in IJARSCT (Vol. 5, Issue 2), presenting a technology-driven solution for NGO management and digital connectivity.',
    link: researchPaper,
    icon: "📄",
  },
];

//skills data for skills page

export const technicalSkills = [
  { name: "HTML", level: 90, color: "#E34F26", icon: "🔷" },
  { name: "CSS", level: 85, color: "#1572B6", icon: "🎨" },
  { name: "JavaScript", level: 80, color: "#F7DF1E", icon: "⚡" },
  { name: "React", level: 75, color: "#61DAFB", icon: "⚛️" },
  { name: "Tailwind CSS", level: 75, color: "#38B2AC", icon: "🌬️" },
  { name: "Node.js", level: 70, color: "#339933", icon: "🟢" },
  { name: "Express.js", level: 70, color: "#ffffff", icon: "🚂" },
  { name: "MongoDB", level: 65, color: "#47A248", icon: "🍃" },
  { name: "GSAP", level: 65, color: "#88CE02", icon: "✨" },
  { name: "Framer Motion", level: 60, color: "#0055FF", icon: "🎞️" },
  { name: "Core Java", level: 80, color: "#007396", icon: "☕" },
  { name: "GitHub", level: 70, color: "#F05032", icon: "🔧" },
  { name: "MySQL", level: 60, color: "#4479A1", icon: "🐬" },
  { name: "C", level: 60, color: "#00599C", icon: "💻" },
];

export const softSkills = [
  { name: "Problem Solving", level: 85 },
  { name: "Communication", level: 80 },
  { name: "Teamwork", level: 90 },
  { name: "Creativity", level: 85 },
  { name: "Time Management", level: 75 },
  { name: "Adaptability", level: 90 },
];

// ProjectPage Data

export const allProjects = [
  {
    _id: "1",
    title: "EduSync",
    description:
      "A full-stack educational platform for NGO scholarship management, digital learning programs, and community education initiatives with real-time features and communication systems.",
    image: eduSync,
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express js",
      "JWT",
      "Socket.io",
      "Nodemailer",
      "Cloudinary",
      "Razorpay",
      "MongoDB",
      "JavaScript",
    ],
    difficulty: "hard",
    liveLink: "https://edu-sync-two-zeta.vercel.app/",
    githubLink: "https://github.com/Sohel1919/CareSync",
  },
  {
    _id: "2",
    title: "NgoConnect",
    description:
      "A full-stack ngo-connect application with role based  authentication, admin dashboard, and payment implementation.",
    image: ngoConnect,
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express js",
      "JWT",
      "Cloudinary",
      "Razorpay",
      "MongoDB",
      "JavaScript",
    ],
    difficulty: "hard",
    liveLink: "https://ngo-connect-navy.vercel.app/",
    githubLink: "https://github.com/Sohel1919/NGO_CONNECT",
  },
  {
    _id: "3",
    title: "Imagify",
    description:
      "Imagify is an AI-powered image generator that transforms text prompts into stunning visuals with just one click. ",
    image: Imagify,
    technologies: [
      "React",
      "MongoDB",
      "Node.js",
      "Express js",
      "JWT",
      "Cloudinary",
      "Razorpay",
      "JavaScript",
      "Tailwind CSS",
    ],
    difficulty: "hard",
    liveLink: "https://imagify-client-flax.vercel.app/",
    githubLink: "https://github.com/Sohel1919/Imagify",
  },
  {
    _id: "4",
    title: "Grocery",
    description:
      "This code is for a grocery website with a responsive design. It includes a header with navigation links, product categories, and featured products",
    image: Grocery,
    technologies: ["Html", "CSS", "JavaScript", "GSAP"],
    difficulty: "easy",
    liveLink: "https://sohel1919.github.io/GROCERY/",
    githubLink: "https://github.com/Sohel1919/GROCERY",
  },
  {
    _id: "5",
    title: "Rejouice-Clone",
    description:
      "REJOUICE-CLONE By using | HTML | | CSS | | JAVASCRIPT | | GSAP | to showcase skills",
    image: Rejouice,
    technologies: ["Html", "CSS", "GSAP", "Java Script"],
    difficulty: "medium",
    liveLink: "https://sohel1919.github.io/Rejouice-Clone/",
    githubLink: "https://github.com/Sohel1919/Rejouice-Clone",
  },
];

// Certification page data

export const allCertifications = [
  {
    title: "MERN Stack Web Development Internship",
    issuer: "PSK Technologies Pvt. Ltd.",
    date: "July 2025 – September 2025",
    description:
      "Successfully completed a MERN Stack Web Development internship at PSK Technologies Pvt. Ltd., Nagpur. Worked in the IT Department and successfully developed the NGO Connect client project using the MERN stack, demonstrating strong coding and full-stack development skills.",
    link: internshipCerti,
    icon: "🧑‍💻",
  },
  {
    title: "Research Paper Publication – NGO Connect",
    issuer:
      "International Journal of Advanced Research in Science, Communication and Technology (IJARSCT)",
    date: "November 2025",
    description:
      'Published a research paper titled NGO Connect in IJARSCT (Vol. 5, Issue 2), presenting a technology-driven solution for NGO management and digital connectivity.',
    link: researchPaper,
    icon: "📄",
  },

  {
    title: "Full Stack Web Development",
    issuer: "Apna College",
    date: "2025",
    description:
      "Successfully completed the Delta (Full Stack Web Development) course from Apna College, gaining hands-on experience in modern web development technologies.",
    link: webDevCerti,
    icon: "🌐",
  },
  {
    title: "Java Algorithms and Data Structures",
    issuer: "Apna College",
    date: "2025",
    description: "Mastered Java algorithms and data structures.",
    link: javaCerti,
    icon: "📊",
  },
  {
    title: "Cyber security",
    issuer: "Eduskills",
    date: "2025",
    description: "Completed comprehensive Cybersecurity training course.",
    link: cyberCerti,
    icon: "💻",
  },
];
