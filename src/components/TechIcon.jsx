import {
  SiJavascript,
  SiTypescript,
  SiSharp,
  SiC,
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiBlazor,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiMui,
  SiDotnet,
  SiNestjs,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiPrisma,
  SiFirebase,
  SiAppwrite,
  SiFlutter,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiMicrosoftsqlserver,
  SiMicrosoftazure,
  SiDocker,
  SiVercel,
  SiHostinger,
  SiGit,
  SiCypress,
  SiJunit5,
  SiFigma,
  SiGimp,
  SiArduino,
  SiEasyeda,
} from "react-icons/si";
import { RiJavaFill } from "react-icons/ri";
import {
  TbBrandReactNative,
  TbCode,
  TbApi,
  TbWebhook,
  TbDatabase,
  TbRocket,
  TbInfinity,
  TbReportAnalytics,
  TbBrain,
  TbScan,
  TbLayersSubtract,
  TbMessageChatbot,
  TbVectorTriangle,
  TbSparkles,
  TbArrowsShuffle,
  TbCreditCard,
  TbCloudUpload,
} from "react-icons/tb";

// Brand-tinted icons, kept muted so the page stays calm.
const ICONS = {
  // Languages
  "C#": [SiSharp, "#a179dc"],
  TypeScript: [SiTypescript, "#3b82c4"],
  JavaScript: [SiJavascript, "#e8d44d"],
  SQL: [TbDatabase, "#9ca3af"],
  Java: [RiJavaFill, "#e76f00"],
  C: [SiC, "#7f9cd6"],
  // Frontend
  Angular: [SiAngular, "#dd3a44"],
  AngularJS: [SiAngular, "#c5484f"],
  React: [SiReact, "#61dafb"],
  "React.js": [SiReact, "#61dafb"],
  "Next.js": [SiNextdotjs, "#e5e5e5"],
  Blazor: [SiBlazor, "#a87fdb"],
  "Tailwind CSS": [SiTailwindcss, "#38bdf8"],
  HTML: [SiHtml5, "#e8693c"],
  CSS: [SiCss3, "#4f8fd8"],
  "Material UI": [SiMui, "#3d8ef7"],
  // Backend
  "ASP.NET Core Web API": [SiDotnet, "#8c6bd6"],
  ".NET (C#)": [SiDotnet, "#8c6bd6"],
  "Nest.js": [SiNestjs, "#e0234e"],
  "Node.js": [SiNodedotjs, "#6cc24a"],
  "Express.js": [SiExpress, "#d4d4d4"],
  "Spring Boot": [SiSpringboot, "#6db33f"],
  "REST APIs": [TbApi, "#7dd3c0"],
  Webhooks: [TbWebhook, "#e879a0"],
  "Entity Framework Core": [TbDatabase, "#8c6bd6"],
  "Prisma ORM": [SiPrisma, "#a5b4fc"],
  // Databases
  "Microsoft SQL Server": [SiMicrosoftsqlserver, "#d9534f"],
  MSSQL: [SiMicrosoftsqlserver, "#d9534f"],
  PostgreSQL: [SiPostgresql, "#5b8fc7"],
  MySQL: [SiMysql, "#5d97c4"],
  MongoDB: [SiMongodb, "#4fae4e"],
  Firebase: [SiFirebase, "#ffca28"],
  Appwrite: [SiAppwrite, "#fd366e"],
  // Cloud & DevOps
  "Microsoft Azure": [SiMicrosoftazure, "#3b9de0"],
  "Azure App Service": [SiMicrosoftazure, "#3b9de0"],
  "Azure Blob Storage": [SiMicrosoftazure, "#3b9de0"],
  Docker: [SiDocker, "#2496ed"],
  Coolify: [TbRocket, "#a78bfa"],
  Vercel: [SiVercel, "#e5e5e5"],
  Hostinger: [SiHostinger, "#8a73e6"],
  "CI/CD": [TbInfinity, "#7dd3c0"],
  Git: [SiGit, "#f05033"],
  // Testing & reporting
  Cypress: [SiCypress, "#9fb4c7"],
  JUnit: [SiJunit5, "#25a162"],
  "SSRS / Report Builder": [TbReportAnalytics, "#d9534f"],
  SSRS: [TbReportAnalytics, "#d9534f"],
  // Mobile
  "React Native": [TbBrandReactNative, "#61dafb"],
  Flutter: [SiFlutter, "#4fb7f0"],
  // AI / ML
  "Deep Learning": [TbBrain, "#f0a6ca"],
  CNNs: [TbLayersSubtract, "#f0a6ca"],
  "Transfer Learning": [TbArrowsShuffle, "#f0a6ca"],
  "Medical Image Analysis": [TbScan, "#f0a6ca"],
  "LLM Integration": [TbMessageChatbot, "#f0a6ca"],
  RAG: [TbVectorTriangle, "#f0a6ca"],
  "AI API Integration": [TbSparkles, "#f0a6ca"],
  // Practices
  "Agile / Scrum": [TbArrowsShuffle, "#9ca3af"],
  "PayHere Payment Gateway": [TbCreditCard, "#7dd3c0"],
  PayHere: [TbCreditCard, "#7dd3c0"],
  "Full-Stack Deployment": [TbCloudUpload, "#7dd3c0"],
  // Other
  Figma: [SiFigma, "#a259ff"],
  GIMP: [SiGimp, "#b8a48a"],
  Arduino: [SiArduino, "#2bb6bf"],
  EasyEDA: [SiEasyeda, "#4aa3df"],
};

const TechIcon = ({ name, className = "h-4 w-4" }) => {
  const [Icon, color] = ICONS[name] ?? [TbCode, "#a3a3a3"];
  return <Icon className={className} style={{ color }} aria-hidden="true" />;
};

export const TechChip = ({ name }) => (
  <span className="chip">
    <TechIcon name={name} className="h-3.5 w-3.5" />
    {name}
  </span>
);

export default TechIcon;
