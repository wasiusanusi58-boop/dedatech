import { Activity, Users, Database, Globe, Linkedin, Mail, Twitter, Smartphone, MessageSquare, Zap, ShieldCheck, BarChart3, Code } from "lucide-react";
import { Project, NavItem, SocialLink } from "./types.ts";

// David Sanusi's Professional Portrait
export const PROFILE_IMAGE_URL = "/profile.jpeg";

export const SITE_NAME = "DeDa Technologies";

export const NAV_ITEMS: NavItem[] = [
  { label: "Executive Profile", href: "#about" },
  { label: "Digital Solutions", href: "#work" },
  { label: "Connect", href: "#contact" },
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Daily Health Reminder App",
    description: "Successfully deployed to improve medication adherence for HIV, TB, and PMTCT patients, supporting better treatment outcomes at scale.",
    fullDescription: "A Health Informatics cornerstone designed to bridge the gap between clinical intent and patient reality. This AI-enabled health application automates medication management, providing predictive alerts and unified data ecosystems for healthcare providers in emerging markets.",
    challenges: [
      "Optimizing healthcare workflows in low-connectivity environments.",
      "Designing for high-stakes interoperability and data precision.",
      "Scaling clinical decision support through pattern detection."
    ],
    category: "Health Informatics",
    icon: Activity,
    tags: ["Healthcare AI", "Predictive Analytics", "Systems Thinking"],
  },
  {
    id: "2",
    title: "HR Resume Analyzer",
    description: "AI-powered platform that automates candidate evaluation for smarter talent acquisition and workforce optimization.",
    fullDescription: "Leveraging intelligent automation to transform fragmented recruitment processes into unified ecosystems. This platform uses NLP to detect talent trends and align workforce strategy with measurable business impact.",
    challenges: [
      "Mitigating algorithmic bias in talent discovery.",
      "Scaling structured product thinking for enterprise environments.",
      "Turning unstructured resume data into actionable workforce insights."
    ],
    category: "Intelligent Automation",
    icon: Users,
    tags: ["NLP", "Enterprise AI", "Strategic Execution"],
  },
  {
    id: "3",
    title: "Soccer Talent Analyzer",
    description: "Leverages AI to track, predict, and enhance player performance, enabling data-driven team strategy and scouting.",
    fullDescription: "A demonstration of how data-powered business strategy can revolutionize sports. This engine uses AI to detect performance patterns and provide decision-support solutions for elite scouting and tactical optimization.",
    challenges: [
      "Integrating disparate wearable data streams for unified analysis.",
      "Developing predictive models for injury prevention and player growth.",
      "Simplifying complex sports data into executive-level clarity."
    ],
    category: "Data-Powered Strategy",
    icon: BarChart3,
    tags: ["Sports Tech", "Pattern Detection", "Predictive Insights"],
  },
  {
    id: "4",
    title: "Website Development & Digital Presence",
    description: "Full-stack design and deployment of premium brand websites — from UX strategy and responsive builds to SEO and live hosting. Reference: The S Villas Lagos.",
    fullDescription: "End-to-end web engineering for high-impact brands. This engagement covered the complete digital lifecycle — translating brand identity into a world-class responsive website, optimising for performance and search visibility, and deploying to a production-grade hosting environment. The S Villas Lagos serves as a flagship showcase of this capability.",
    challenges: [
      "Crafting a premium aesthetic that converts brand vision into pixel-perfect UI.",
      "Achieving sub-2s load times with rich media and full mobile responsiveness.",
      "Implementing SEO architecture that drives organic discovery for luxury hospitality."
    ],
    category: "Web Engineering",
    icon: Code,
    tags: ["UX Design", "Front-End Dev", "Brand Strategy", "SEO"],
    liveUrl: "https://www.thesvillaslagos.com/",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "WhatsApp", url: "https://wa.me/2348160839344", icon: MessageSquare },
  { platform: "Mobile", url: "tel:07044134888", icon: Smartphone },
  { platform: "LinkedIn", url: "https://linkedin.com", icon: Linkedin },
  { platform: "Twitter", url: "https://twitter.com", icon: Twitter },
];

export const ABOUT_TEXT = `David Sanusi is a forward-thinking AI innovator and solutions architect who designs practical, high-impact digital tools across healthcare, workforce, sports, and more. He specializes in turning data and AI into actionable solutions that solve real-world problems and drive measurable results.`;

export const PHILOSOPHY_TEXT = `He thrives at the intersection of innovation, technology, and social impact, designing tools that are scalable, actionable, and capable of transforming how organizations and communities solve complex challenges.`;