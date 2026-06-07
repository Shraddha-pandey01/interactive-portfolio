import React from 'react';
import { motion } from 'framer-motion';
import { Code, Monitor, Server, Database, Shield, Layers, Cloud, Cpu, Sparkles } from 'lucide-react';
import RadialOrbitalTimeline from './ui/radial-orbital-timeline';

// Mapped skill data for Shraddha Pandey's portfolio
const skillTimelineData = [
  {
    id: 1,
    title: "Languages",
    date: "JavaScript / SQL",
    content: "Foundational scripting & query languages. Proficient in modern JavaScript (ES6+, asynchronous promises, modular patterns) and relational SQL query structures.",
    category: "Languages",
    icon: Code,
    relatedIds: [2, 3],
    status: "completed",
    energy: 90,
  },
  {
    id: 2,
    title: "Frontend",
    date: "React / HTML5 / CSS3",
    content: "Building responsive visual interfaces. Creating modular state-aware components in React.js, semantic layouts in HTML5, and responsive styling in CSS3.",
    category: "Frontend",
    icon: Monitor,
    relatedIds: [1, 3],
    status: "in-progress",
    energy: 70,
  },
  {
    id: 3,
    title: "Backend Core",
    date: "Node.js / Express.js",
    content: "Primary stack focus. Developing high-performance, modular API services. Implementing MVC architectures, Express routing pipelines, and custom middleware handlers.",
    category: "Backend",
    icon: Server,
    relatedIds: [1, 2, 4, 5],
    status: "completed",
    energy: 95,
  },
  {
    id: 4,
    title: "Databases",
    date: "MongoDB / MySQL",
    content: "Configuring robust persistence layers. Designing schemas and indexes in MongoDB (via Mongoose ODM) and structuring tables/relationships in MySQL.",
    category: "Databases",
    icon: Database,
    relatedIds: [3, 5],
    status: "completed",
    energy: 85,
  },
  {
    id: 5,
    title: "Auth & Security",
    date: "JWT / Redis / Limits",
    content: "Securing APIs and resources. Implementing JSON Web Token (JWT) stateless auth, Redis-backed token blacklist trackers, and server-side request rate limiting.",
    category: "Security",
    icon: Shield,
    relatedIds: [3, 4],
    status: "completed",
    energy: 90,
  },
  {
    id: 6,
    title: "Architecture",
    date: "MVC / RESTful APIs",
    content: "Designing clean codebases with strict separation of concerns, modular route architectures, and standardized REST API response structures.",
    category: "Architecture",
    icon: Layers,
    relatedIds: [3, 7],
    status: "completed",
    energy: 90,
  },
  {
    id: 7,
    title: "DevOps",
    date: "AWS / Git / GitHub",
    content: "Handling version control and cloud basics. Standardizing workflows with Git/GitHub and exploring modular deployments on AWS server instances.",
    category: "DevOps",
    icon: Cloud,
    relatedIds: [3, 6],
    status: "in-progress",
    energy: 75,
  },
  {
    id: 8,
    title: "Tools",
    date: "Postman / VS Code",
    content: "Maximizing developer productivity. Writing clean structured scripts in VS Code and validating endpoint integrations using Postman environment variables.",
    category: "Tools",
    icon: Cpu,
    relatedIds: [3],
    status: "completed",
    energy: 85,
  },
  {
    id: 9,
    title: "Exploring",
    date: "AI / Systems",
    content: "Deep diving into GenAI prompt engineering, LLM integrations, system design caching patterns, and open-source backend automations.",
    category: "Exploring",
    icon: Sparkles,
    relatedIds: [3],
    status: "in-progress",
    energy: 65,
  }
];

export default function Skills() {
  return (
    <section 
      id="skills" 
      className="relative w-full py-20 md:py-28 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-left">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-primary block mb-2">
            MY SKILLS
          </span>
          <motion.div
            initial={{ clipPath: 'polygon(0 0, 0 100%, 0 100%, 0 0)' }}
            whileInView={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display text-text-primary bg-gradient-to-r from-cyan-primary via-glow-highlight to-violet-accent bg-clip-text text-transparent inline-block pb-1">
              Interactive Skill Matrix
            </h2>
          </motion.div>
        </div>

        {/* Radial Orbital Timeline component */}
        <div className="w-full flex justify-center items-center">
          <RadialOrbitalTimeline timelineData={skillTimelineData} />
        </div>
      </div>
    </section>
  );
}