import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Code2, Network, Workflow } from 'lucide-react';
import { exploring } from '../data/portfolio';

// Icon Map helper
const iconMap = {
  1: <Sparkles className="text-violet-accent" size={20} />,
  2: <Code2 className="text-violet-accent" size={20} />,
  3: <Network className="text-violet-accent" size={20} />,
  4: <Workflow className="text-violet-accent" size={20} />,
};

export default function Exploring() {
  return (
    <section 
      id="exploring" 
      className="relative w-full py-20 md:py-24 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-12 md:mb-16 text-left">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-primary block mb-2">
            GROWTH MINDSET
          </span>
          <motion.div
            initial={{ clipPath: 'polygon(0 0, 0 100%, 0 100%, 0 0)' }}
            whileInView={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display text-text-primary bg-gradient-to-r from-cyan-primary via-glow-highlight to-violet-accent bg-clip-text text-transparent inline-block pb-1">
              Currently Exploring
            </h2>
          </motion.div>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          {exploring.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.1 }}
              className="flex items-start gap-4 p-5 md:p-6 bg-surface-card/70 backdrop-blur-md border border-border-subtle rounded-xl border-l-2 border-l-violet-accent text-left hover:bg-surface-elevated/40 transition-colors duration-300 group cursor-default"
            >
              {/* Icon container */}
              <div className="p-2.5 rounded-lg bg-surface-elevated border border-border-subtle/80 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                {iconMap[item.id]}
              </div>

              {/* Title and description */}
              <div className="flex flex-col gap-1">
                <h3 className="text-base font-bold text-text-primary group-hover:text-cyan-primary transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm text-text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
