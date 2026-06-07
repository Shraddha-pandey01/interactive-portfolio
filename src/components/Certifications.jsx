import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle } from 'lucide-react';
import { certifications } from '../data/portfolio';

export default function Certifications() {
  return (
    <section 
      id="certifications" 
      className="relative w-full py-20 md:py-24 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-12 md:mb-16 text-center flex flex-col items-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-primary block mb-2">
            CREDENTIALS
          </span>
          <motion.div
            initial={{ clipPath: 'polygon(0 0, 0 100%, 0 100%, 0 0)' }}
            whileInView={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display text-text-primary bg-gradient-to-r from-cyan-primary via-glow-highlight to-violet-accent bg-clip-text text-transparent inline-block pb-1">
              Certifications
            </h2>
          </motion.div>
        </div>

        {/* Certifications row */}
        <div className="flex flex-wrap items-stretch justify-center gap-6 max-w-4xl mx-auto">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.1 }}
              className="w-full sm:w-[260px] bg-white rounded-xl p-6 flex flex-col justify-between text-left shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-default"
            >
              <div>
                {/* Brand Logo Top-Left: Green star badge with HR symbol */}
                <div className="flex items-center justify-between mb-5">
                  <div className="relative w-10 h-10 flex items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                    {/* Green Star Badge */}
                    <svg viewBox="0 0 24 24" className="w-8 h-8 fill-emerald-500 absolute">
                      <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.4 8.168L12 18.896l-7.334 3.857 1.4-8.168L.132 9.41l8.2-1.192z"/>
                    </svg>
                    {/* HR Bracket/Monogram */}
                    <span className="font-mono text-xs font-bold text-white relative z-10 leading-none">H</span>
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 font-mono">
                    HACKERRANK
                  </span>
                </div>

                {/* Certification Name Bold */}
                <h3 className="text-lg font-bold text-slate-900 mb-1 leading-tight group-hover:text-emerald-600 transition-colors duration-300">
                  {cert.name}
                </h3>
              </div>

              {/* Issuer + Verified in Green Below */}
              <div className="flex items-center gap-1.5 pt-4 mt-6 border-t border-slate-100 text-xs text-emerald-600 font-semibold">
                <CheckCircle size={14} className="text-emerald-500 fill-emerald-50" />
                <span>Verified Credential</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
