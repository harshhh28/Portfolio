import type { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    title: "soapbridge - SOAP-to-Agent Gateway (Go)",
    description: "CLI that parses a legacy SOAP/WSDL service once and generates a standalone gateway exposing every operation as REST, an MCP tool server, and an OpenAPI 3.0 spec, all from a single shared model so the three surfaces can't drift apart. Includes a WSDL-driven mock SOAP backend for zero-dependency testing and a GoReleaser + Homebrew release pipeline.",
    github: "https://github.com/harshhh28/soapbridge",
    demo: "https://github.com/harshhh28/soapbridge#quickstart",
    demoLabel: "Docs",
    tags: ["Go", "SOAP", "WSDL", "MCP", "OpenAPI", "Cobra", "GoReleaser"],
  },
  {
    title: "agent-carry - Portable AI Coding Sessions (Node.js)",
    description: "npm CLI and Claude Code plugin that moves coding-agent sessions between machines and folders. Rewrites project paths on import, merges by record UUID so repeat imports are safe, redacts credential-shaped strings on export, and supports AES-256-GCM encrypted bundles and shared-folder sync.",
    github: "https://github.com/harshhh28/agent-carry",
    demo: "https://www.npmjs.com/package/agent-carry",
    demoLabel: "npm",
    tags: ["Node.js", "JavaScript", "CLI", "Claude Code", "AES-256-GCM"],
  },
  {
    title: "git-as-life-log - Personal History Tracker (Python)",
    description: "Telegram-bot journal where git itself is the database: CrewAI agents parse free-text notes into dated Markdown with YAML front-matter, generate daily/weekly/monthly summaries, answer natural-language questions via a hybrid deterministic + embedding-based RAG search, and self-heal missing or malformed entries, committing every change to git as the source of truth.",
    github: "https://github.com/harshhh28/git-as-life-log",
    demo: "https://github.com/harshhh28/git-as-life-log/tree/main/docs/flows",
    demoLabel: "Flow Diagrams",
    tags: ["Python", "CrewAI", "Groq", "Telegram Bot", "GitPython", "FAISS", "RAG"],
  },
  {
    title: "HIA - Health Insights Agent (Python)",
    description: "Healthcare platform (550+ users) with multi-model cascade (Llama-4/3.3/3.1), analyzing 750+ reports. Retrieval-augmented (RAG) conversational AI using a FAISS vector index and Hugging Face (HF) embeddings; secure auth, session management, rate limiting (15/day), PDF parsing (up to 20MB) with Supabase. Won global Streamlit Connect Challenge; 240+ stars, 95+ forks on GitHub.",
    github: "https://github.com/harshhh28/hia",
    demo: "https://hiahealth.streamlit.app",
    tags: ["Python", "Streamlit", "Groq", "Supabase", "LangChain", "FAISS", "Llama"],
  },
  {
    title: "HIA - Health Analysis Agent (Next.js)",
    description: "AI-powered health agent to analyze reports and deliver personalized diagnostics using Groq AI. Contextual embeddings via pgvector (vector search built into Postgres); secure JWT-based sessions with OAuth sign-in for privacy and usability. PDF extraction and validation pipeline handling up to 10MB reports with offline analysis fallback.",
    github: "https://github.com/harshhh28/hia-js",
    demo: "https://hiahealth.vercel.app",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Docker", "Hugging Face", "Groq", "NextAuth.js", "pgvector"],
  },
  {
    title: "Spring Talk - AI Powered ChatApp",
    description: "Atomic Design Pattern and MVC architecture. Real-time data and authentication with Firebase; Gemini API for one-tap message enhancement and queries. Integrated Cloudinary for media.",
    github: "https://github.com/harshhh28/G12_Chat_Application",
    demo: "https://youtu.be/UtoEn-mm9b0",
    demoLabel: "Demo",
    tags: ["React Native", "Expo", "Firebase", "Cloudinary", "Babel", "Gradle", "Jest", "Gemini API"],
  },
];
