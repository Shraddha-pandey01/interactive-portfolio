import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';

export default function About() {
  // Stats data
  const stats = [
    { number: "3+", label: "Projects Built" },
    { number: "3", label: "HackerRank Certs" },
    { number: "1 Yr", label: "Deep in Backend" },
  ];

  return (
    <section 
      id="about" 
      className="relative w-full py-20 md:py-28 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-12 md:mb-16 text-left">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-primary block mb-2">
            WHO I AM
          </span>
          <motion.div
            initial={{ clipPath: 'polygon(0 0, 0 100%, 0 100%, 0 0)' }}
            whileInView={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display text-text-primary bg-gradient-to-r from-cyan-primary via-glow-highlight to-violet-accent bg-clip-text text-transparent inline-block pb-1">
              About Me
            </h2>
          </motion.div>
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Profile Photo (Left 3 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 flex items-center justify-center"
          >
            <div className="relative group rounded-2xl overflow-hidden p-[1px] bg-gradient-to-b from-cyan-primary/20 to-violet-accent/20 hover:from-cyan-primary/50 hover:to-violet-accent/50 transition-all duration-300 w-full max-w-[280px] shadow-2xl">
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-violet-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
              
              <img
                src="/shraddha.jpg"
                alt="Shraddha Pandey Profile"
                className="w-full aspect-[3/4] object-cover rounded-2xl group-hover:scale-[1.03] transition-transform duration-500 relative z-0"
              />
              
              {/* Viewfinder Corner Details */}
              <div className="absolute top-3 left-3 w-3.5 h-3.5 border-t-2 border-l-2 border-cyan-primary/70 pointer-events-none z-20" />
              <div className="absolute top-3 right-3 w-3.5 h-3.5 border-t-2 border-r-2 border-cyan-primary/70 pointer-events-none z-20" />
              <div className="absolute bottom-3 left-3 w-3.5 h-3.5 border-b-2 border-l-2 border-cyan-primary/70 pointer-events-none z-20" />
              <div className="absolute bottom-3 right-3 w-3.5 h-3.5 border-b-2 border-r-2 border-cyan-primary/70 pointer-events-none z-20" />
            </div>
          </motion.div>

          {/* Bio text (Middle 5 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-center text-left"
          >
            <p className="text-text-muted text-base md:text-lg leading-relaxed mb-6">
              I'm <strong className="text-cyan-primary font-medium">Shraddha</strong>, a backend-first developer on a full MERN journey. I love building the invisible infrastructure that makes apps secure and scalable — from JWT authentication systems to Redis-cached APIs and modular MVC architectures.
            </p>
            <p className="text-text-muted text-base md:text-lg leading-relaxed mb-6">
              Currently learning React to complete the full-stack, and deeply curious about how AI is reshaping what we build and how we build it. I design codebases with a clear separation of concerns, strict modular structures, and production-level stability.
            </p>
            <p className="text-text-muted text-base md:text-lg leading-relaxed">
              When I'm not configuring routes or optimizing database queries, I study system design patterns and experiment with prompt automation.
            </p>
          </motion.div>

          {/* Stats Cards (Right 4 cols) */}
          <div className="lg:col-span-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 gap-5">
            {stats.map((stat, idx) => (
              <GlassCard 
                key={idx} 
                delay={idx * 0.1}
                className="h-full flex items-center justify-center"
              >
                <div className="flex lg:flex-row items-center gap-5 w-full">
                  <span className="text-4xl md:text-5xl font-bold font-display tracking-tight bg-gradient-to-r from-cyan-primary to-violet-accent bg-clip-text text-transparent select-none min-w-[90px]">
                    {stat.number}
                  </span>
                  <div className="h-8 w-[1px] bg-border-subtle/60 hidden lg:block" />
                  <span className="text-sm font-semibold tracking-wide text-text-muted">
                    {stat.label}
                  </span>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}