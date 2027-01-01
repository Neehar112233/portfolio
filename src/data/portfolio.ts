import nemochatLg from "../assets/projects/nemochat.webp";
import nemochatSm from "../assets/projects/nemochat-640.webp";
import smartreachLg from "../assets/projects/smartreach.webp";
import smartreachSm from "../assets/projects/smartreach-640.webp";
import attendanceLg from "../assets/projects/attendance.webp";
import attendanceSm from "../assets/projects/attendance-640.webp";

export interface BlueprintStage {
  label: string;
  tech: string;
  detail: string;
}

export interface ProjectItemData {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  status?: "Live";
  description: string;
  contributions: string[];
  stack: string[];
  highlightedResult: {
    label: string;
    value: string;
  };
  compactMetric: string;
  engineeringDetails: string[];
  blueprint: BlueprintStage[];
  screenshot: {
    src: string;
    srcSet: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
  liveUrl?: string;
  githubUrl: string;
  githubLabel: string;
  featured?: boolean;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  period: string;
  institution: string;
  location: string;
  program: string;
  status?: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  issuerCode: string;
  issued: string;
  credentialId?: string;
  verifyUrl?: string;
  verifyLabel?: string;
  /** Keep backup Google Drive PDF link here if you want to switch later */
  backupDriveUrl?: string;
}

export const SITE_CONFIG = {
  name: "Navele Neehar",
  shortRole: "Software Engineer | Backend Development",
  availability: "Open to opportunities · 2027 Graduate",
  heroHeading: "Hi, I'm Navele Neehar.",
  heroHeadline: "Software Engineer focused on backend development.",
  heroDescription:
    "I'm a final-year Computer Science student who builds real-time applications, REST APIs and database-driven software using Java, Python and JavaScript.",
  location: "Andhra Pradesh, India · Open to relocation",
  cityRegion: "Andhra Pradesh, India",
  domain: "https://neeharnavele.me",
  resumeUrl: "/Navele_Neehar_Resume.pdf",
  resumeFilename: "Navele_Neehar_Resume.pdf",
  email: "naveleneehar2006@gmail.com",
  emailHref:
    "mailto:naveleneehar2006@gmail.com?subject=Software%20Engineering%20Opportunity",
  whatsappHref: "https://wa.me/917989970791",
  githubHref: "https://github.com/Neehar112233",
  linkedinHref: "https://linkedin.com/in/neehar-navele",
  /**
   * Side project game link (left disabled until moved off neeharnavele.me,
   * because this portfolio will be served at https://neeharnavele.me/).
   * Once hosted at e.g. https://game.neeharnavele.me/, fill in `href` to enable.
   */
  sideProjectLink: {
    label: "A simple game",
    href: "https://game.neeharnavele.me/",
  },
  codingProfiles: [
    { label: "LeetCode", href: "https://leetcode.com/u/neehar04/" },
    {
      label: "GeeksforGeeks",
      href: "https://www.geeksforgeeks.org/profile/neeharnavele",
    },
    { label: "CodeChef", href: "https://www.codechef.com/users/u23a81a43c0" },
  ],
} as const;

export const NAV_ITEMS = [
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "credentials", label: "Credentials", href: "#credentials" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export const PROJECTS: ProjectItemData[] = [
  {
    id: "nemochat",
    index: "01",
    title: "NemoChat",
    shortTitle: "NemoChat",
    subtitle: "Real-Time Messaging Application",
    status: "Live",
    featured: true,
    description:
      "A real-time messaging application that allows users to create and join chat rooms and exchange messages instantly using WebSockets.",
    contributions: [
      "Implemented real-time room-based messaging using Cloudflare Durable Objects and WebSockets.",
      "Automated builds and deployments through GitHub Actions (30.6 s average across five successful runs).",
      "Tested message delivery under concurrent client connections.",
    ],
    stack: [
      "JavaScript",
      "WebSockets",
      "Cloudflare Workers",
      "Durable Objects",
      "MongoDB Atlas",
      "GitHub Actions",
    ],
    highlightedResult: {
      label: "Local concurrency test",
      value:
        "5,000 of 5,000 expected message deliveries received during a local test with 250 concurrent clients.",
    },
    compactMetric: "5,000 / 5,000 delivered · 33.14 ms p95 (local test)",
    engineeringDetails: [
      "The local benchmark recorded 33.14 ms p95 message delivery latency with MongoDB disabled.",
      "GitHub Actions automated Cloudflare builds and deployments with a 30.6 s average over five successful runs.",
      "These numbers come from a controlled local benchmark environment and do not represent production performance or real-user traffic.",
    ],
    blueprint: [
      {
        label: "Browser clients",
        tech: "WebSockets",
        detail: "Clients open persistent room-scoped WebSocket connections.",
      },
      {
        label: "Edge router",
        tech: "Cloudflare Workers",
        detail: "Routes each room connection to its dedicated Durable Object.",
      },
      {
        label: "Room coordinator",
        tech: "Durable Objects",
        detail: "Maintains active socket state and broadcasts room messages.",
      },
      {
        label: "Persistence",
        tech: "MongoDB Atlas",
        detail: "Stores user records; disabled during local latency benchmark.",
      },
    ],
    screenshot: {
      src: nemochatLg,
      srcSet: `${nemochatSm} 640w, ${nemochatLg} 1280w`,
      alt: "NemoChat active chat room showing a live showcase room with a sample welcome message",
      caption: "NemoChat — Active room interface with a sample showcase message.",
      width: 1280,
      height: 800,
    },
    liveUrl: "https://nemochat.neeharnavele.me/",
    githubUrl: "https://github.com/Neehar112233/nemochat",
    githubLabel: "Source Code",
  },
  {
    id: "smartreach",
    index: "02",
    title: "SmartReach",
    shortTitle: "SmartReach",
    subtitle: "Personalized Email Outreach Platform",
    status: "Live",
    description:
      "A web application that helps users organize contacts, generate personalized outreach emails and manage campaign history from one place.",
    contributions: [
      "Developed REST APIs using Python and FastAPI.",
      "Managed concurrent email generation using asyncio semaphores.",
      "Investigated MongoDB query execution and index usage.",
    ],
    stack: ["Python", "FastAPI", "MongoDB", "REST APIs", "Asyncio"],
    highlightedResult: {
      label: "Database query audit",
      value:
        "Tested 14 MongoDB queries and identified two queries performing in-memory sorting.",
    },
    compactMetric: "14 queries audited · 2 in-memory sorts found",
    engineeringDetails: [
      "Implemented an asyncio semaphore to limit email generation to five concurrent tasks per request.",
      "Findings reflect query execution plans inspected during development; unmeasured throughput or latency improvements are intentionally not claimed.",
    ],
    blueprint: [
      {
        label: "API layer",
        tech: "FastAPI · REST",
        detail: "Validates contacts, campaign configs, and history endpoints.",
      },
      {
        label: "Concurrency gate",
        tech: "asyncio.Semaphore(5)",
        detail: "Caps personalized email generation at five tasks per request.",
      },
      {
        label: "Query storage",
        tech: "MongoDB",
        detail: "Stores campaigns and logs; 14 queries checked for index usage.",
      },
      {
        label: "Audit finding",
        tech: "Explain plans",
        detail: "Flagged two queries performing in-memory sorting during tests.",
      },
    ],
    screenshot: {
      src: smartreachLg,
      srcSet: `${smartreachSm} 640w, ${smartreachLg} 1280w`,
      alt: "SmartReach outreach campaigns dashboard showing sample campaign status summaries",
      caption:
        "SmartReach — Outreach campaigns workspace displaying sample campaign entries.",
      width: 1280,
      height: 800,
    },
    liveUrl: "https://smart-reach-theta.vercel.app/",
    githubUrl: "https://github.com/Neehar112233/SmartReach",
    githubLabel: "Source Code",
  },
  {
    id: "attendance-system",
    index: "03",
    title: "Automated Attendance System",
    shortTitle: "Attendance",
    subtitle: "Face Recognition-Based Attendance Management",
    description:
      "A computer vision application that recognizes registered faces and records attendance automatically using Python and MongoDB.",
    contributions: [
      "Implemented HOG-based face detection.",
      "Used 128-dimensional face encodings for recognition.",
      "Integrated MongoDB Atlas for attendance storage.",
    ],
    stack: ["Python", "OpenCV", "face_recognition", "MongoDB Atlas"],
    highlightedResult: {
      label: "Small-scale evaluation",
      value:
        "Correctly matched 47 of 48 image variations in a small test involving two individuals.",
    },
    compactMetric: "47 / 48 matched (2-person test) · 5.56 ms vector check",
    engineeringDetails: [
      "One masked-face variation was missed during testing.",
      "A separate in-memory benchmark averaged 5.56 ms when comparing one face encoding against 1,000 synthetic vectors.",
      "Because the test involved only two individuals, this result documents the prototype check rather than general recognition accuracy.",
    ],
    blueprint: [
      {
        label: "Frame capture",
        tech: "OpenCV",
        detail: "Reads input frames and prepares them for face detection.",
      },
      {
        label: "Face detection",
        tech: "HOG detector",
        detail: "Locates face regions before encoding extraction.",
      },
      {
        label: "Vector matching",
        tech: "128-d encodings",
        detail: "Compares extracted embeddings against registered vectors.",
      },
      {
        label: "Attendance log",
        tech: "MongoDB Atlas",
        detail: "Records timestamped subject-wise attendance entries.",
      },
    ],
    screenshot: {
      src: attendanceLg,
      srcSet: `${attendanceSm} 640w, ${attendanceLg} 1280w`,
      alt: "Automated Attendance System dashboard showing filtered sample attendance records and registered entries",
      caption:
        "Automated Attendance System — Records dashboard with sample test entries.",
      width: 1280,
      height: 800,
    },
    githubUrl: "https://github.com/Neehar112233/attendence_system",
    githubLabel: "View Source Code",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming Languages",
    items: ["Java", "Python", "JavaScript", "SQL"],
  },
  {
    category: "Backend and APIs",
    items: ["FastAPI", "Node.js", "REST APIs", "WebSockets", "Webhooks"],
  },
  {
    category: "Frontend",
    items: ["HTML5", "CSS3", "React.js"],
  },
  {
    category: "Databases",
    items: ["MySQL", "MongoDB", "MongoDB Atlas", "Database Indexing"],
  },
  {
    category: "Cloud and Development Tools",
    items: [
      "AWS",
      "Cloudflare Workers",
      "Git",
      "GitHub",
      "GitHub Actions",
      "Postman",
    ],
  },
  {
    category: "Computer Science Fundamentals",
    items: [
      "Object-Oriented Programming",
      "Data Structures and Algorithms",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

/**
 * Education timeline sourced from new_resume.pdf.
 * Academic percentages are intentionally omitted here and remain in the PDF resume.
 */
export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    period: "2023 – 2027",
    institution: "Sri Vasavi Engineering College",
    location: "Tadepalligudem, Andhra Pradesh",
    program:
      "B.Tech in Computer Science and Engineering (Artificial Intelligence)",
    status: "Current",
  },
  {
    period: "2021 – 2023",
    institution: "Sri Chaitanya Junior College",
    location: "Eluru, Andhra Pradesh",
    program: "Intermediate (MPC)",
  },
];

/**
 * Centralized certification configuration.
 * Update verifyUrl here whenever an official credential link is available.
 * Leave verifyUrl undefined to display a certification without a link.
 */
export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "gcp-ace",
    name: "Google Cloud Certified Associate Cloud Engineer",
    issuer: "Google Cloud",
    issuerCode: "GC",
    issued: "Aug 2026",
    credentialId: "9884f91adedd4275b3b0846e4b693882",
    verifyUrl:
      "https://drive.google.com/file/d/10A3MV8ajm0icnickxn8sUiIfruucHtSE/view",
    verifyLabel: "View Certificate",
  },
  {
    id: "aws-ccp",
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    issuerCode: "AWS",
    issued: "Mar 2026",
    credentialId: "81a2c6c5ad0c4598a7563d4f02635ba7",
    verifyUrl:
      "https://drive.google.com/file/d/17WhP4DmYPC3BBGHa_Z1AiHcZYLyyPK7N/view",
    verifyLabel: "View Certificate",
  },
  {
    id: "sap-abap",
    name: "SAP Certified Associate – Back-End Developer, ABAP Cloud",
    issuer: "SAP",
    issuerCode: "SAP",
    issued: "Aug 2026",
    verifyUrl:
      "https://www.credly.com/badges/f96a32a8-0e31-4569-a662-fbddf6394fe4",
    verifyLabel: "Verify Credential",
    backupDriveUrl:
      "https://drive.google.com/file/d/1gARbbniYhUjhKFBrHB3M4tpNzuMLETHO/view",
  },
  {
    id: "mongodb-java",
    name: "MongoDB Certified Developer – Java Track",
    issuer: "MongoDB",
    issuerCode: "MDB",
    issued: "Apr 2026",
    credentialId: "MDBsz0pgl4s2f",
    verifyUrl:
      "https://drive.google.com/file/d/1F5nkjGDWzy4IL4oBkLiHr33QxiMtTiPZ/view",
    verifyLabel: "View Certificate",
  },
];

export const ABOUT_PARAGRAPHS = [
  "I'm Neehar, a Computer Science student from Andhra Pradesh, graduating in 2027.",
  "I enjoy understanding what happens behind an application, from how APIs handle requests to how databases respond as the workload grows. My recent projects have given me experience with real-time messaging, asynchronous processing and computer vision.",
  "I'm looking for an opportunity to work with experienced engineers, contribute to real products and become a better software developer.",
] as const;

export const CONTACT_COPY = {
  heading: "Let's work together.",
  description:
    "I'm open to software engineering opportunities across India. If you have a role that fits my background, I'd be happy to connect.",
} as const;
