import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, BookOpen } from 'lucide-react';
import { education } from '../data/portfolio';
import GlassCard from '../ui/GlassCard';

export default function Education() {
  return (
    <section 
      id="education" 
      className="relative w-full py-20 md:py-24 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-12 md:mb-16 text-left">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-primary block mb-2">
            ACADEMICS
          </span>
          <motion.div
            initial={{ clipPath: 'polygon(0 0, 0 100%, 0 100%, 0 0)' }}
            whileInView={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display text-text-primary bg-gradient-to-r from-cyan-primary via-glow-highlight to-violet-accent bg-clip-text text-transparent inline-block pb-1">
              Education
            </h2>
          </motion.div>
        </div>

        {/* Timeline wrapper */}
        <div className="relative max-w-3xl mx-auto md:mx-0 text-left pl-6 md:pl-10 border-l border-border-subtle/80 py-4">
          
          {/* Vertical timeline node dot */}
          <div className="absolute top-8 -left-[7px] w-[13px] h-[13px] rounded-full bg-bg-base border-2 border-cyan-primary flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-primary animate-ping-slow" />
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard 
              className="border-l-4 border-l-cyan-primary"
            >
              <div className="flex flex-col gap-4">
                {/* Degree & Year Badge */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h3 className="text-xl md:text-2xl font-bold text-text-primary flex items-center gap-2.5">
                    <GraduationCap className="text-cyan-primary" size={24} />
                    {education.degree}
                  </h3>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-cyan-primary/20 bg-cyan-primary/5 text-cyan-primary text-xs font-semibold self-start sm:self-auto font-mono">
                    <Calendar size={12} />
                    <span>{education.period}</span>
                  </div>
                </div>

                {/* School Name */}
                <span className="text-base font-semibold text-text-muted">
                  {education.school}
                </span>

                {/* Coursework list */}
                <div className="mt-4 pt-4 border-t border-border-subtle/40">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-text-primary mb-3 flex items-center gap-2 font-mono">
                    <BookOpen size={14} className="text-violet-accent" />
                    Relevant Coursework
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {education.coursework.map((course) => (
                      <span 
                        key={course}
                        className="px-3 py-1.5 rounded-lg bg-surface-elevated/80 text-xs font-medium text-text-muted border border-border-subtle/50"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
