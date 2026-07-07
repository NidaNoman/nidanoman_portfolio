import {
  Bot,
  BrainCircuit,
  Code2,
  Database,
  GitBranch,
  Globe2,
  Layers3,
  Network,
  Rocket,
  ServerCog,
  Sparkles,
  Workflow,
  Zap
} from "lucide-react";

export const siteConfig = {
  name: "Nida Noman",
  role: "Agentic AI & Full Stack Developer",
  title: "Nida Noman | Agentic AI & Full Stack Developer",
  description:
    "Nida Noman builds intelligent AI agents, automation workflows, and modern full-stack applications using Next.js, FastAPI, OpenAI APIs, and scalable architectures.",
  url: "https://nida-noman.vercel.app",
  email: "nidanoman2518@gmail.com",
  keywords: [
    "Nida Noman",
    "Agentic AI Developer",
    "Full Stack Developer",
    "AI Agents",
    "OpenAI API",
    "Next.js Developer",
    "FastAPI Developer",
    "Workflow Automation",
    "MCP Server",
    "LLM Integration",
    "Modern Web Applications"
  ],
  links: {
    linkedin: "https://www.linkedin.com/in/nida-noman-bb3a192b5/",
    github: "https://github.com/nida-noman"
  }
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" }
];

export const metrics = [
  { value: "AI", label: "Agent-first systems" },
  { value: "95+", label: "Performance target" },
  { value: "API", label: "Integration focused" }
];

export const skillGroups = [
  {
    title: "Languages",
    icon: Code2,
    skills: ["JavaScript", "TypeScript", "Python"]
  },
  {
    title: "Frontend",
    icon: Layers3,
    skills: ["Next.js", "React", "Tailwind CSS", "Responsive UI"]
  },
  {
    title: "Backend",
    icon: ServerCog,
    skills: ["Node.js", "FastAPI", "REST APIs", "API Integration"]
  },
  {
    title: "AI",
    icon: BrainCircuit,
    skills: ["OpenAI API", "Agent SDK", "MCP Server", "N8N", "Claude Code", "Gemini CLI", "LLM Integration"]
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MongoDB"]
  },
  {
    title: "Tools",
    icon: GitBranch,
    skills: ["Docker", "Git", "GitHub"]
  }
];

export const projects = [
  {
    title: "AI Powered To Do Application",
    description: "Smart task management with AI chatbot integration using OpenAI API.",
    category: "AI",
    image: "/projects/ai-todo.svg",
    tech: ["Next.js", "Tailwind", "OpenAI API"],
    liveUrl: "https://hackathon2-phasef4-c1ei.vercel.app/",
    icon: Bot
  },
  {
    title: "Physical AI & Humanoid Robotics Book",
    description: "Digital AI book explaining Physical AI and robotics using Claude Code and Gemini CLI.",
    category: "AI",
    image: "/projects/robotics-book.svg",
    tech: ["Claude Code", "Gemini CLI", "AI Content Systems"],
    liveUrl: "https://hackhaton-phase1.vercel.app/",
    icon: BrainCircuit
  },
  {
    title: "Dynamic Resume Builder",
    description: "Resume builder with real-time preview and downloadable resume.",
    category: "Web",
    image: "/projects/resume-builder.svg",
    tech: ["React", "TypeScript", "PDF Export"],
    liveUrl: "https://hacka1-mile-4.vercel.app/",
    icon: Layers3
  },
  {
    title: "CMS Blog Platform",
    description: "Reusable blog platform with modern responsive architecture.",
    category: "Web",
    image: "/projects/cms-blog.svg",
    tech: ["Next.js", "CMS", "Responsive UI"],
    liveUrl: "https://blog-website-lac-seven.vercel.app/",
    icon: Globe2
  },
  {
    title: "AutoMate",
    description: "Agentic AI system for car sale, purchase, and repair automation.",
    category: "Automation",
    image: "/projects/automate.svg",
    tech: ["Agentic AI", "Automation", "API Integration"],
    liveUrl: "https://automate-demo.vercel.app",
    icon: Workflow
  }
];

export const projectCategories = ["All", "AI", "Web", "Automation"] as const;

export const services = [
  {
    title: "AI Agent Development",
    description: "Goal-driven agents that reason, use tools, and orchestrate real workflows.",
    icon: Bot
  },
  {
    title: "Workflow Automation",
    description: "Reliable automations for repetitive business operations, routing, and data movement.",
    icon: Workflow
  },
  {
    title: "Full Stack Development",
    description: "Fast, accessible applications built with modern frontend and backend architecture.",
    icon: Rocket
  },
  {
    title: "API Integration",
    description: "Clean integrations across third-party platforms, AI APIs, and internal services.",
    icon: Network
  },
  {
    title: "Custom AI Solutions",
    description: "LLM-powered tools, assistants, and decision systems tailored to product goals.",
    icon: Sparkles
  },
  {
    title: "Modern Web Applications",
    description: "Premium web experiences with performance, SEO, accessibility, and motion polish.",
    icon: Zap
  }
];
