// src/data/portfolio.js

export const profile = {
  name: "Shraddha Pandey",
  location: "Ranchi, Jharkhand",
  email: "Shraddha.official22@gmail.com",
  phone: "+91 7462988276",
  linkedin: "https://www.linkedin.com/in/shraddha-pandey-7a2730378/",
  github: "https://github.com/Shraddha-pandey01",
  roles: ["MERN Stack Developer", "Backend Engineer", "Node.js Specialist", "Full Stack Developer (in progress)"],
  tagline: "Building secure, scalable, and modern web applications with Node.js, Express.js, MongoDB, and React — while exploring the future of AI-powered solutions.",
  available: true,
};

export const skills = {
  Languages: ["JavaScript (ES6+)", "SQL"],
  Frontend: ["React.js", "HTML5", "CSS3"],
  Backend: ["Node.js", "Express.js"],
  Databases: ["MongoDB", "Mongoose", "MySQL"],
  "Auth & Security": ["JWT", "OTP (Nodemailer)", "Redis", "Rate Limiting"],
  Architecture: ["MVC", "Modular Routes", "Middleware Pattern", "RESTful APIs"],
  "Cloud & DevOps": ["AWS", "Git", "GitHub"],
  Tools: ["Postman", "VS Code"],
  Exploring: ["Generative AI", "Prompt Engineering", "AI Automations"],
};

export const projects = [
  {
    id: 1,
    title: "JWT Authentication System",
    subtitle: "Security Microservice",
    stack: ["Node.js", "Express.js", "MongoDB", "Redis", "JWT", "Nodemailer"],
    description: "A production-grade, full-stack-ready authentication microservice. Implements industry-standard security patterns: JWT-based stateless authentication with configurable token expiry, OTP email verification via Nodemailer, Redis for fast volatile storage (OTP TTL management), and Express rate limiting middleware to prevent brute-force and API abuse. Architected strictly in MVC — routes, controllers, services, and middleware are fully separated for testability and scalability.",
    bullets: [
      "JWT tokens with refresh + access token rotation",
      "Redis-backed OTP with automatic expiry (TTL)",
      "Rate limiting: 100 req / 15 min per IP on auth endpoints",
      "Clean MVC: zero business logic in routes"
    ],
    github: "https://github.com/Shraddha-pandey01"
  },
  {
    id: 2,
    title: "TODO CRUD Application",
    subtitle: "RESTful Service",
    stack: ["Node.js", "Express.js", "MongoDB", "REST API"],
    description: "A fully structured task management REST API, designed as a frontend-agnostic backend service ready to connect to any client (React, mobile, etc.). Demonstrates clean separation of concerns: modular routes, controller-layer business logic, Mongoose schemas optimized for status-based queries, and centralized error-handling middleware. The codebase follows the same scalable patterns used in production Node.js services.",
    bullets: [
      "Full CRUD: GET /tasks, POST /tasks, PUT /tasks/:id, DELETE /tasks/:id",
      "Input validation middleware on all write operations",
      "MongoDB schema with status, priority, and dueDate indexing",
      "Error responses follow RFC 7807 (Problem Details) structure"
    ],
    github: "https://github.com/Shraddha-pandey01"
  },
  {
    id: 3,
    title: "Simon Says Game",
    subtitle: "Interactive Game",
    stack: ["JavaScript", "HTML5", "CSS3"],
    description: "A browser-based memory game built with vanilla JavaScript to sharpen DOM manipulation, event handling, and game-state management. Features dynamic sequence generation, progressive difficulty scaling, and visual/audio feedback. The codebase is intentionally structured to demonstrate component-like thinking in vanilla JS — a stepping stone toward the React component architecture being actively learned.",
    bullets: [
      "Pure JS, zero dependencies — showcases fundamentals",
      "Responsive layout works on mobile and desktop",
      "Difficulty increases every level (sequence length++)",
      "Architecture designed for easy React migration"
    ],
    github: "https://github.com/Shraddha-pandey01"
  }
];

export const certifications = [
  {
    name: "Node.js",
    issuer: "HackerRank",
    verified: true,
    visual: "Node.js"
  },
  {
    name: "CSS",
    issuer: "HackerRank",
    verified: true,
    visual: "CSS"
  },
  {
    name: "SQL",
    issuer: "HackerRank",
    verified: true,
    visual: "SQL"
  }
];

export const education = {
  degree: "B.VOC — Software Development",
  school: "Allahabad University",
  period: "2025 – 2027",
  coursework: ["Web Development", "Database Systems", "Cloud Computing"]
};

export const exploring = [
  {
    id: 1,
    title: "Generative AI & Prompt Engineering",
    description: "Integrating LLMs and generative agents into backend server workflows."
  },
  {
    id: 2,
    title: "React.js",
    description: "Completing the MERN stack journey to build modern full-stack web applications."
  },
  {
    id: 3,
    title: "Backend System Design",
    description: "Deep-diving into REST APIs, Redis caching strategies, and load balancing patterns."
  },
  {
    id: 4,
    title: "AI Workflow Automation",
    description: "Exploring open-source automation tools like n8n and building complex AI integrations."
  }
];
