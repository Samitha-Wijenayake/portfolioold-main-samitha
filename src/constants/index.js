// Single source of truth for portfolio content.
// Every entry below comes from the existing portfolio. Update this file to change the site.

import tuitionWeb from "../assets/optimized/tuition-web.webp";
import tuitionMobile from "../assets/optimized/tuition-mobile.webp";
import moraCarrom from "../assets/optimized/mora-carrom.webp";
import portfolioShot from "../assets/optimized/portfolio.webp";
import bottleMachine from "../assets/optimized/bottle-machine.webp";
import uomLogo from "../assets/uomlogo.png";
import sjvLogo from "../assets/sjvlogo.png";

export const PROFILE = {
  name: "Samitha Wijenayake",
  initials: "SW",
  role: "Associate Software Engineer",
  location: "Kegalle, Sri Lanka",
  availability: "Open to Software Engineering roles",
  summary:
    "I’m passionate about turning ideas into meaningful digital experiences. I enjoy solving complex problems, exploring new possibilities and creating solutions that make a real difference. I believe great software is not just about writing code, but about thoughtful design, continuous learning and building things that truly matter.",
};

export const LINKS = {
  email: "samithamahesh@gmail.com",
  phoneDisplay: "+94 71 140 2286",
  phoneHref: "tel:+94711402286",
  resume:
    "https://drive.google.com/file/d/1MvIU50mIbYT7dKWR836rc6eVopX9zlr5/view?usp=sharing",
  github: "https://github.com/Samitha-Wijenayake",
  linkedin: "https://www.linkedin.com/in/samitha-wijenayake-4509b4241/",
  hackerrank: "https://www.hackerrank.com/profile/samithamahesh",
  medium: "https://medium.com/@samithamahesh",
};

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "leadership", label: "Leadership" },
  { id: "contact", label: "Contact" },
];

export const ABOUT_POINTS = [
  {
    title: "Production software engineering",
    text: "Associate Software Engineer since Sep 2025 at Medcube and now Expendables, after being promoted from intern. I ship features for healthcare, legal and business platforms.",
  },
  {
    title: "Full stack, APIs and data",
    text: "Angular, Next.js and React frontends on top of ASP.NET Core and Nest.js REST APIs, backed by SQL Server and PostgreSQL. Also payment webhooks, reporting and deployment.",
  },
  {
    title: "AI and machine learning",
    text: "Deep learning with CNNs and transfer learning for medical image analysis, plus LLM integration and RAG in applications.",
  },
  {
    title: "Leadership beyond code",
    text: "INTECS coordinator, FIT Future Careers organizer, Rotaract project chair, and University Colours awardee in carrom.",
  },
];

export const QUICK_FACTS = [
  { label: "Experience", value: "1.5+ years" },
  { label: "Current role", value: "Associate SE" },
  { label: "Degree", value: "B.Sc. (Hons) IT" },
];

export const EXPERIENCE = [
  {
    company: "Expendables",
    roles: [{ title: "Associate Software Engineer", period: "Apr 2026 – Present" }],
    current: true,
    highlights: [
      "Built and delivered two administrative modules for internal business workflows using Next.js, TypeScript and Nest.js, with supporting REST APIs and PostgreSQL data flows.",
      "Integrated the PayHere payment gateway with webhook-driven status synchronization, automating payment verification and the application workflows that follow it.",
      "Deployed and managed full-stack applications on Hostinger using Coolify, setting up a consistent deployment workflow for frontend and backend services.",
    ],
    stack: ["Next.js", "TypeScript", "Nest.js", "PostgreSQL", "PayHere", "Webhooks", "Coolify", "Hostinger"],
  },
  {
    company: "Medcube",
    location: "Colombo, Sri Lanka",
    roles: [
      { title: "Associate Software Engineer", period: "Sep 2025 – Mar 2026" },
      { title: "Software Engineering Intern", period: "Mar 2025 – Sep 2025" },
    ],
    badge: "Promoted from intern",
    highlights: [
      "Developed full-stack features for healthcare and legal software platforms, including ClaudMD, PI Audit Pros and Cyclone RCM.",
      "Built Angular frontend modules and .NET (C#) backend APIs integrated with Microsoft SQL Server.",
      "Designed and maintained SSRS reports using Microsoft Report Builder.",
      "Implemented API integrations, data validation and real-time form validation to improve data accuracy across application forms.",
    ],
    stack: ["Angular", ".NET (C#)", "Microsoft SQL Server", "SSRS"],
  },
];

// Icon keys are resolved in components/TechIcon.jsx
export const SKILL_GROUPS = [
  {
    title: "Languages",
    items: ["C#", "TypeScript", "JavaScript", "SQL", "C"],
  },
  {
    title: "Frontend",
    items: ["Angular", "AngularJS", "React", "Next.js", "Blazor", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    title: "Backend & APIs",
    items: [
      "ASP.NET Core Web API",
      "Nest.js",
      "Node.js",
      "Express.js",
      "Spring Boot",
      "REST APIs",
      "Webhooks",
      "Entity Framework Core",
      "Prisma ORM",
    ],
  },
  {
    title: "Databases",
    items: ["Microsoft SQL Server", "PostgreSQL", "MySQL", "MongoDB", "Firebase", "Appwrite"],
  },
  {
    title: "Cloud & DevOps",
    items: [
      "Azure App Service",
      "Azure Blob Storage",
      "Docker",
      "Coolify",
      "Vercel",
      "Hostinger",
      "CI/CD",
      "Git",
    ],
  },
  {
    title: "AI / ML",
    items: [
      "Deep Learning",
      "CNNs",
      "Transfer Learning",
      "Medical Image Analysis",
      "LLM Integration",
      "RAG",
      "AI API Integration",
    ],
  },
  {
    title: "Testing & Reporting",
    items: ["Cypress", "JUnit", "SSRS / Report Builder"],
  },
  {
    title: "Mobile",
    items: ["React Native", "Flutter"],
  },
  {
    title: "Practices",
    items: ["Agile / Scrum", "PayHere Payment Gateway", "Full-Stack Deployment"],
  },
];

export const LEADERSHIP = [
  {
    role: "Coordinator",
    org: "INTECS, Faculty of Information Technology, University of Moratuwa",
    kind: "leadership",
  },
  {
    role: "Organizer, FIT Future Careers career fair",
    org: "INTECS",
    period: "2024, 2025, 2026",
    kind: "leadership",
  },
  {
    role: "Chairperson, Project Seaside Saviours & Project Wana Addara",
    org: "Rotaract Club of Alumni of University of Moratuwa",
    period: "2023, 2024",
    detail: "Environmental projects",
    kind: "community",
  },
  {
    role: "Committee Member",
    org: "Rotaract Club of Alumni of University of Moratuwa",
    detail: "Including Project Serpente, an animal welfare project (2023)",
    kind: "community",
  },
  {
    role: "University Colours Awardee, Carrom",
    org: "University of Moratuwa",
    detail: "Runner-up at Sri Lanka University Games (SLUG) 2025",
    period: "2025",
    kind: "award",
  },
];

// Add `github` / `demo` URLs to any project to show those buttons.
export const PROJECTS = [
  {
    title: "Mora Carrom",
    subtitle: "Web platform for the UoM Carrom Society",
    year: "2024",
    status: "In progress",
    role: "Full Stack Developer",
    image: moraCarrom,
    description:
      "Web application for the Carrom Society of the University of Moratuwa, built across both frontend and backend.",
    features: ["Match scheduling", "Player comparisons", "Fully responsive interface"],
    stack: ["React.js", "Node.js", "MongoDB", "Material UI"],
    featured: true,
  },
  {
    title: "Tuition Class Management System",
    subtitle: "Web application · 2nd-year team project",
    year: "2024",
    role: "Full Stack Developer",
    image: tuitionWeb,
    description:
      "An online platform that improves how students find and access tuition classes, serving both students and teachers.",
    features: ["Class discovery for students", "Teacher-facing management", "Team-built product"],
    stack: ["React.js", "Node.js", "MongoDB", "Material UI"],
    featured: true,
  },
  {
    title: "Tuition Class Management System",
    subtitle: "Mobile application · 2nd-year team project",
    year: "2024",
    role: "Full Stack Developer",
    image: tuitionMobile,
    description:
      "The mobile companion to the tuition platform, bringing class discovery and access to students' phones.",
    features: ["Cross-platform mobile app", "Shared backend with the web app"],
    stack: ["Flutter", "Node.js", "MongoDB"],
    featured: true,
  },
  {
    title: "React Native Mini Project",
    subtitle: "Mobile Applications Development module",
    year: "2024",
    role: "Frontend Developer",
    description:
      "A mobile app with registration and login, smooth navigation and a home page of items fetched from a public API, shown as cards.",
    features: [
      "User authentication",
      "Public API integration",
      "Click tracking with a floating button",
      "State management",
    ],
    stack: ["React Native", "Node.js", "MongoDB"],
  },
  {
    title: "Smart Bottle Filling Machine",
    subtitle: "Hardware project",
    year: "2022",
    image: bottleMachine,
    description:
      "An automated bottle filling system that ensures precise liquid quantities, aimed at improving efficiency in liquid production and bottling.",
    features: ["Automated precision filling", "Custom circuit design"],
    stack: ["Arduino", "EasyEDA"],
  },
  {
    title: "Personal Portfolio",
    subtitle: "First version of this site",
    year: "2024",
    image: portfolioShot,
    imagePosition: "object-left-top",
    description:
      "A responsive personal site presenting skills, projects and contact details, with a working contact form.",
    features: ["Responsive layout", "EmailJS contact form"],
    stack: ["React.js", "Tailwind CSS"],
  },
];

export const EDUCATION = [
  {
    school: "University of Moratuwa",
    logo: uomLogo,
    qualification: "B.Sc. (Hons) in Information Technology",
    period: "2022 - 2026",
    details: [
      "Coursework includes Data Structures & Algorithms, Object-Oriented Programming and Database Management Systems.",
    ],
  },
  {
    school: "Swarna Jayanthi National College, Kegalle",
    logo: sjvLogo,
    qualification: "GCE Advanced & Ordinary Level",
    period: "Secondary education",
    details: [
      "A/L — Biological Science stream, results ACC",
      "O/L — 7 A's and 2 B's",
    ],
  },
];
