// ---------------------------------------------------------------------------
// Single source of truth for the resume.
//
// You can change your resume in two ways:
//   1. In code — edit the values below (these are the defaults).
//   2. In the browser — click "Edit" and change anything, then click "Download".
//      Browser edits are saved to localStorage automatically.
//
// The renderer and the ATS plain-text export both use this exact shape, so
// keep the structure intact when you add or remove content.
// ---------------------------------------------------------------------------

export const defaultResume = {
  name: "Surajit Jana",
  headline: "Aspiring Software Developer | AI & Agents Enthusiast",
  location: "Kolkata, India",
  phone: "+91-9330975907",
  email: "surajitdev20107@gmail.com",
  links: [
    {
      label: "GitHub",
      value: "surajit20107",
      url: "https://github.com/surajit20107",
    },
    {
      label: "Portfolio",
      value: "surajit-dev.vercel.app",
      url: "https://surajit-dev.vercel.app",
    },
    {
      label: "Leetcode",
      value: "surajit_07",
      url: "https://leetcode.com/u/surajit_07",
    },
    {
      label: "Linkedin",
      value: "surajit-jana20107",
      url: "https://www.linkedin.com/in/surajit-jana20107",
    },
  ],

  summary:
    "Full Stack Developer with 2+ years of hands-on JavaScript/TypeScript development experience across freelance projects. Shipped 5+ production web applications and AI-integrated SaaS tools reaching 200+ cumulative users, with expertise in React, Next.js, Node.js, backend engineering, REST APIs, database management, AI integration, and cloud deployment.",

  // Order of the body sections in the rendered resume and the plain-text
  // export. Reorder this list to change which section appears first.
  sectionOrder: ["summary", "skills", "education", "experience", "projects"],

  skills: [
    {
      label: "Core Computer Science",
      value:
        "Data Structures & Algorithms, Object-Oriented Programming, DBMS, Operating Systems, Computer Networks, System Design, Design Patterns",
    },
    {
      label: "Software Engineering",
      value:
        "MVC Architecture, REST API Design, Authentication & Authorization, Caching, CI/CD, Version Control, Microservices",
    },
    {
      label: "Languages",
      value: "JavaScript (ES6+), TypeScript, SQL, Python, GoLang, C, C++, Java",
    },
    {
      label: "Frontend",
      value:
        "HTML5, CSS3, React.js, Next.js, React Native, Redux / Redux Toolkit, React Query, Tailwind CSS, Framer Motion, MUI, Bootstrap",
    },
    {
      label: "Backend",
      value:
        "Node.js, Express.js, Fastify, Hono, Spring Boot, Gin-gonic, FastAPI, REST APIs, GraphQL, Socket.IO, JWT Auth, OAuth, MVC Architecture, Microservices",
    },
    {
      label: "Databases",
      value:
        "MongoDB, PostgreSQL, Redis, Prisma ORM, Pinecone vector DB, Supabase, SQLite",
    },
    {
      label: "AI & Agents",
      value:
        "LangChain, LangGraph, Google Gemini AI, Vercel AI SDK, Inngest Agent Kit, Tavily, Zod",
    },
    {
      label: "Tools & Deployment",
      value:
        "Git, GitHub, GitHub Actions (CI/CD), Docker, Nginx, Linux, Vercel, Render, Netlify, Cloudinary, Postman, Figma, VS Code",
    },
  ],

  experience: [
    {
      title: "Full Stack Developer",
      company: "Freelance (Self-Employed, Remote)",
      dates: "Jun 2024 – Present",
      bullets: [
        "Designed, built, and deployed 5+ production web apps end-to-end — from requirements and UI/UX through backend engineering and testing — on Vercel and Render.",
        "Set up GitHub Actions CI/CD pipelines and Redis caching per app, while owning architecture decisions, client communication, and post-launch support solo across all projects.",
      ],
    },
  ],

  projects: [
    {
      name: "PDF RAG",
      tech: "Next.js, React, TypeScript, Node.js, Express.js, BullMQ, Redis, Pinecone, MongoDB, Clerk",
      links: [
        {
          label: "GitHub",
          value: "github.com/surajit20107/pdf-rag",
          url: "https://github.com/surajit20107/pdf-rag",
        },
      ],
      bullets: [
        "Engineered a full-stack Retrieval-Augmented Generation (RAG) application that enables users to ask natural-language questions about uploaded PDFs, generating context-grounded answers from document content.",
        "Built an end-to-end document ingestion pipeline covering PDF text extraction, chunking with overlapping context, vector embedding using llama-text-embed-v2, and metadata-aware storage in Pinecone.",
        "Designed asynchronous document processing with BullMQ and Redis, decoupling computationally intensive embedding tasks from the Express.js server and enabling non-blocking uploads with processing-status updates.",
        "Implemented semantic retrieval using top-k vector similarity search and context-constrained LLM prompting to generate answers grounded in retrieved document chunks.",
        "Developed an interactive Next.js interface with authenticated document uploads, conversational Q&A, Markdown-rendered responses, and real-time loading indicators.",
      ],
    },
    {
      name: "Code Hawk",
      tech: "Next.js, TypeScript, AI SDK, Google Gemini, Better Auth, PostgreSQL, Prisma, Pinecone, Inngest, Octokit, Polar.sh",
      links: [
        {
          label: "GitHub",
          value: "github.com/surajit20107/code-hawk",
          url: "https://github.com/surajit20107/code-hawk",
        },
        {
          label: "Live",
          value: "code-hawk.vercel.app",
          url: "https://code-hawk.vercel.app",
        },
      ],
      bullets: [
        "Engineered an AI-powered GitHub pull request review platform using Google Gemini and Retrieval-Augmented Generation (RAG) to analyze modified code and generate contextual feedback, reducing unnecessary context processing by 80%.",
        "Built an event-driven review pipeline using GitHub Webhooks, Octokit, and Inngest to asynchronously process pull requests and automate AI-generated code review comments.",
        "Implemented GitHub OAuth and multi-repository integration, enabling developers to connect repositories and manage automated code reviews.",
        "Developed a developer analytics dashboard with 12-month contribution insights, tracking commits, pull requests, reviews, and repository activity.",
        "Integrated Polar.sh subscription management with tier-based plans and review-credit tracking to support usage-based access and billing.",
      ],
    },
    {
      name: "AI Ticket Agent",
      tech: "MongoDB, Express.js, React, Node.js, Inngest Agent Kit, Google Generative AI, JWT, Tailwind CSS",
      links: [
        {
          label: "GitHub",
          value: "github.com/surajit20107/Ai-Ticket-Agent",
          url: "https://github.com/surajit20107/Ai-Ticket-Agent",
        },
        {
          label: "Live",
          value: "ticket-pilot.vercel.app",
          url: "https://ticket-pilot.vercel.app",
        },
      ],
      bullets: [
        "Engineered an AI-powered support ticket automation system using Google Generative AI and Inngest Agent Kit to classify incoming tickets and streamline support workflows.",
        "Automated 70%+ of support-ticket classification, reducing manual triage effort for more than 20 beta users.",
        "Implemented JWT-based authentication and scoped access control across the MERN stack to secure user sessions and restrict access to authorized resources.",
        "Developed RESTful APIs and integrated MongoDB to manage support tickets, user data, and ticket-processing workflows.",
      ],
    },
  ],

  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      school: "IGNOU, Kolkata",
      dates: "Currently Pursuing",
    },
    {
      degree: "Higher Secondary (Class XII)",
      school: "West Bengal Board",
      dates: "Passed 2021",
    },
    {
      degree: "Secondary (Class X)",
      school: "West Bengal Board",
      dates: "Passed 2019",
    },
  ],
};

export const DEFAULT_SECTION_ORDER = defaultResume.sectionOrder;
