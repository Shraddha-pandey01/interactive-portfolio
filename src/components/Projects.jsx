import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Shield, Server, Activity } from 'lucide-react';
import { GithubIcon } from '../ui/SocialIcons';
import { projects } from '../data/portfolio';
import GlassCard from '../ui/GlassCard';

export default function Projects() {
  const [hoveredId, setHoveredId] = useState(null);

  // Custom SVGs for card headers
  const renderCardVisual = (projectId) => {
    switch (projectId) {
      case 1:
        // JWT Auth system diagram
        return (
          <div className="w-full h-[140px] border border-border-subtle/50 rounded-xl bg-bg-base/40 flex items-center justify-center p-3 relative overflow-hidden select-none mb-6">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E305011_1px,transparent_1px),linear-gradient(to_bottom,#1E305011_1px,transparent_1px)] bg-[size:14px_24px]" />
            <svg viewBox="0 0 400 120" className="w-full h-full relative z-10 font-mono text-[9px] font-semibold">
              <defs>
                <linearGradient id="cyan-violet" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#22D3EE" />
                  <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
              </defs>
              
              {/* Client Box */}
              <rect x="10" y="45" width="55" height="30" rx="6" fill="#0F1A2E" stroke="#22D3EE" strokeWidth="1.5" />
              <text x="21" y="63" fill="#F0F9FF">Client</text>
              
              {/* Arrow 1 */}
              <path d="M 65 60 L 92 60" fill="none" stroke="#1E3050" strokeWidth="1.5" />
              <polygon points="95,60 90,57 90,63" fill="#1E3050" />
              
              {/* API Router Box */}
              <rect x="95" y="45" width="75" height="30" rx="6" fill="#0F1A2E" stroke="#1E3050" strokeWidth="1.5" />
              <text x="107" y="63" fill="#F0F9FF">API Router</text>

              {/* Arrow 2 */}
              <path d="M 170 60 L 197 60" fill="none" stroke="#1E3050" strokeWidth="1.5" />
              <polygon points="200,60 195,57 195,63" fill="#1E3050" />

              {/* Auth Middleware */}
              <rect x="200" y="45" width="85" height="30" rx="6" fill="#0F1A2E" stroke="#7C3AED" strokeWidth="1.5" />
              <text x="212" y="63" fill="#F0F9FF">JWT Check</text>

              {/* Arrow 3 */}
              <path d="M 285 60 L 302 60" fill="none" stroke="#1E3050" strokeWidth="1.5" />
              <polygon points="305,60 300,57 300,63" fill="#1E3050" />

              {/* Cache / DB */}
              <rect x="305" y="45" width="85" height="30" rx="6" fill="#0F1A2E" stroke="url(#cyan-violet)" strokeWidth="1.5" />
              <text x="313" y="63" fill="#F0F9FF">Redis Cache</text>
            </svg>
          </div>
        );
      case 2:
        // TODO RESTful service diagram
        return (
          <div className="w-full h-[140px] border border-border-subtle/50 rounded-xl bg-bg-base/40 flex items-center justify-center p-3 relative overflow-hidden select-none mb-6">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E305011_1px,transparent_1px),linear-gradient(to_bottom,#1E305011_1px,transparent_1px)] bg-[size:14px_24px]" />
            <svg viewBox="0 0 400 120" className="w-full h-full relative z-10 font-mono text-[9px] font-semibold">
              <defs>
                <linearGradient id="cyan-violet-2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#22D3EE" />
                  <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
              </defs>
              
              {/* Client Box */}
              <rect x="10" y="45" width="55" height="30" rx="6" fill="#0F1A2E" stroke="#22D3EE" strokeWidth="1.5" />
              <text x="21" y="63" fill="#F0F9FF">Client</text>
              
              {/* Arrow 1 */}
              <path d="M 65 60 L 92 60" fill="none" stroke="#1E3050" strokeWidth="1.5" />
              <polygon points="95,60 90,57 90,63" fill="#1E3050" />
              
              {/* Controller Box */}
              <rect x="95" y="45" width="80" height="30" rx="6" fill="#0F1A2E" stroke="#1E3050" strokeWidth="1.5" />
              <text x="110" y="63" fill="#F0F9FF">Controller</text>

              {/* Arrow 2 */}
              <path d="M 175 60 L 202 60" fill="none" stroke="#1E3050" strokeWidth="1.5" />
              <polygon points="205,60 200,57 200,63" fill="#1E3050" />

              {/* Mongoose Model */}
              <rect x="205" y="45" width="80" height="30" rx="6" fill="#0F1A2E" stroke="#7C3AED" strokeWidth="1.5" />
              <text x="225" y="63" fill="#F0F9FF">Model</text>

              {/* Arrow 3 */}
              <path d="M 285 60 L 302 60" fill="none" stroke="#1E3050" strokeWidth="1.5" />
              <polygon points="305,60 300,57 300,63" fill="#1E3050" />

              {/* MongoDB */}
              <rect x="305" y="45" width="85" height="30" rx="6" fill="#0F1A2E" stroke="url(#cyan-violet-2)" strokeWidth="1.5" />
              <text x="323" y="63" fill="#F0F9FF">MongoDB</text>
            </svg>
          </div>
        );
      case 3:
        // Simon Says Game pads representation
        return (
          <div className="w-full h-[140px] border border-border-subtle/50 rounded-xl bg-bg-base/40 flex items-center justify-center p-3 relative overflow-hidden select-none mb-6">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E305011_1px,transparent_1px),linear-gradient(to_bottom,#1E305011_1px,transparent_1px)] bg-[size:14px_24px]" />
            <div className="flex gap-4 items-center justify-center relative z-10">
              <div className="w-10 h-10 rounded-tl-full bg-[#10B981] opacity-80 border-2 border-white/10 hover:opacity-100 shadow-[0_0_15px_#10B981] transition-all" />
              <div className="w-10 h-10 rounded-tr-full bg-[#EF4444] opacity-80 border-2 border-white/10 hover:opacity-100 shadow-[0_0_15px_#EF4444] transition-all" />
              <div className="w-10 h-10 rounded-bl-full bg-[#F59E0B] opacity-80 border-2 border-white/10 hover:opacity-100 shadow-[0_0_15px_#F59E0B] transition-all" />
              <div className="w-10 h-10 rounded-br-full bg-[#3B82F6] opacity-80 border-2 border-white/10 hover:opacity-100 shadow-[0_0_15px_#3B82F6] transition-all" />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section 
      id="projects" 
      className="relative w-full py-20 md:py-28 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-left">
        {/* Section Header */}
        <div className="mb-12 md:mb-16">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-primary block mb-2">
            PROJECTS
          </span>
          <motion.div
            initial={{ clipPath: 'polygon(0 0, 0 100%, 0 100%, 0 0)' }}
            whileInView={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display text-text-primary bg-gradient-to-r from-cyan-primary via-glow-highlight to-violet-accent bg-clip-text text-transparent inline-block pb-1">
              My Creations
            </h2>
          </motion.div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className="w-full flex"
            >
              <GlassCard
                className="w-full p-6 flex flex-col justify-between animate-glow"
                onHoverStart={() => setHoveredId(proj.id)}
                onHoverEnd={() => setHoveredId(null)}
              >
                <div>
                  {renderCardVisual(proj.id)}
                  
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#ff6b6b]">
                      {proj.subtitle}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-text-primary mb-3">
                    {proj.title}
                  </h3>

                  <p className="text-sm text-text-muted leading-relaxed mb-6">
                    {proj.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {proj.bullets.map((b, idx) => (
                      <li key={idx} className="text-xs text-text-muted flex items-start">
                        <span className="text-cyan-primary mr-2">•</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-border-subtle/40 flex justify-between items-center">
                  <div className="flex flex-wrap gap-2">
                    {proj.stack.map((s, idx) => (
                      <span key={idx} className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-surface-elevated/60 text-cyan-primary">
                        {s}
                      </span>
                    ))}
                  </div>
                  
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 border border-border-subtle hover:border-cyan-primary text-text-muted hover:text-text-primary rounded-xl transition-all"
                  >
                    <GithubIcon size={16} />
                  </a>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}