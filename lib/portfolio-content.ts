// Single source of truth, matched to your section components. Metadata stays in layout.tsx.

export const links = {
  github: "https://github.com/Akene-Uzezi",
  linkedin: "https://linkedin.com/in/uzezi-akene-7023a8374",
  resume: "/Akene_Uzezi_Resume.pdf",
  photo: "/Akene_Uzezi.jpg",
};

export const hero = {
  name: "Akene Uzezi",
  badge: "Available for new opportunities",
  headline: "Thoughtful design meets robust engineering.",
  text: "Full-stack engineer dedicated to building fast, cloud-ready architectures and immersive web experiences. Focused on precision, performance, and clean execution from server to screen.",
};

export const about = {
  eyebrow: "01 — About Me",
  heading: "About me",
  paragraphs: [
    "I am a Full-Stack Software Engineer focused on building scalable backend architectures, optimized APIs, and seamless user experiences. I bridge the gap between complex server-side logic and clean, high-performance client interfaces.",
    "My development approach is deeply rooted in engineering craft: I build with statically typed precision, rely heavily on containerized and cloud-native workflows, and believe that a great system is defined by its resilience, security, and speed.",
    "When I'm not writing code, I'm usually sharpening my technical skills, studying system design, or diving into complex interactive web experiences.",
  ],
  stackHeading: "Core Tech Stack",
};

export type Project = {
  name: string;
  href: string;
  summary: string;
  bullets: string[];
  tags: string[];
};

export const projects = {
  eyebrow: "02 — Selected Projects",
  heading: "Selected Projects",
  intro:
    "A curated selection of projects showcasing my expertise in backend architecture, system design, and full-stack development.",
  items: [
    {
      name: "URL & Text Summarization API",
      href: "https://github.com/Akene-Uzezi/summ-it-up-backend",
      summary:
        "A high-throughput, multi-tier API built to intelligently scrape, process, and summarize web content and raw text.",
      bullets: [
        "Implemented strict multi-tier rate limiting to optimize API cost management and prevent service abuse.",
        "Engineered resilient web scraping fallbacks to seamlessly handle dynamic, JavaScript-heavy web pages.",
        "Optimized processing pipelines for low-latency delivery of tokenized summary payloads.",
      ],
      tags: ["Node.js", "LangChain", "Cerebras LLaMA", "TypeScript", "Express"],
    },
    {
      name: "Enterprise Document Management System",
      href: "https://github.com/Akene-Uzezi/Document-Repository-React",
      summary:
        "A secure, scalable document management system designed for cross-departmental collaboration and protected asset distribution.",
      bullets: [
        "Engineered granular Role-Based Access Control (RBAC) to dynamically enforce secure data access boundaries.",
        "Implemented high-performance, encrypted file-sharing functionalities across the platform.",
        "Collaborated in a team environment to deliver comprehensive API documentation and system modules.",
      ],
      tags: ["Node.js", "Express", "MongoDB", "RBAC", "Docker"],
    },
    {
      name: "Incident Tracker and Death Reporting Software",
      href: "https://github.com/Akene-Uzezi/incident-tracker",
      summary:
        "A high-throughput backend service designed for real-time incident logging, death reporting, and fast, flexible global search across healthcare records.",
      bullets: [
        "Architected high-performance RESTful APIs using Gin (Golang) to handle real-time incident logging and mortality record management.",
        "Engineered global search functionality using PostgreSQL trigram indexes (pg_trgm) for fast fuzzy matching and text querying across logs.",
        "Designed and optimized relational schemas with ACID-compliant transactions for secure, audit-ready data retention.",
        "Implemented role-scoped authorization and robust input validation to safeguard sensitive healthcare records.",
      ],
      tags: ["Gin (Golang)", "PostgreSQL", "pg_trgm", "REST API", "Docker"],
    },
  ] as Project[],
};

export const sideProjects = {
  eyebrow: "03 — Side Projects",
  heading: "Side Projects",
  intro:
    "Work-in-progress builds and side experiments where I test fresh ideas, refine system design, and continuously iterate.",
  items: [
    {
      name: "E-Commerce Microservices Architecture",
      href: "https://github.com/Akene-Uzezi/ecommerce-microservices",
      summary:
        "A distributed, event-driven e-commerce backend architecture built with decoupled microservices, automated event messaging, and containerized deployments.",
      bullets: [
        "Architected decoupled microservices handling product catalog, order processing, and authentication using event-driven communication.",
        "Implemented asynchronous event publishing and consumption via RabbitMQ to ensure reliable cross-service data consistency.",
        "Containerized microservices with Docker Compose, configuring dynamic API gateway routing, service discovery, and centralized environment management.",
      ],
      tags: ["Go", "Node.js", "Docker", "RabbitMQ", "PostgreSQL", "Redis"],
    },
    {
      name: "Sprout — CLI Project Scaffolder",
      href: "https://github.com/Akene-Uzezi/sprout",
      summary:
        "A fast, lightweight command-line tool written in Go to automate directory structure generation and boilerplate template initialization.",
      bullets: [
        "Engineered an efficient CLI scaffolding utility in Go to instantiate standardized golang project structures dynamically.",
      ],
      tags: ["Go", "CLI", "Automation", "Developer Tools"],
    },
  ] as Project[],
};

export const experience = {
  eyebrow: "04 — Experience",
  heading: "Work experience",
  intro: "Building production-grade systems and contributing to meaningful engineering teams.",
  items: [
    {
      role: "Software Engineer Intern",
      org: "Redeemer's Health Village",
      period: "Present",
      bullets: [
        "Collaborated in a cross-functional engineering team to architect and deploy a secure internal Document Management System.",
        "Designed and implemented secure file-sharing mechanisms and robust role-based access control, ensuring strict compliance with data access policies.",
        "Optimized backend API endpoints for faster data retrieval and improved server response times.",
      ],
    },
  ],
};

export const contact = {
  eyebrow: "05 — Contact",
  heading: "Get in touch",
  text: "Have a project in mind or want to discuss scalable backend system architectures? Drop a line below.",
};
