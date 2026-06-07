import React from 'react';
import { motion } from 'framer-motion';

export default function Chip({ label, proficiency = 80, index = 0 }) {
  // Stagger entry based on index
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        staggerChildren: 0.08,
        delay: index * 0.03,
      }
    }
  };

  return (
    <motion.div
      variants={itemVariants}
      className="relative overflow-hidden rounded-full border border-border-subtle bg-surface-card/60 backdrop-blur-sm px-5 py-2.5 text-sm font-medium text-text-primary transition-all duration-300 hover:scale-[1.05] hover:bg-cyan-primary/5 hover:border-cyan-primary group cursor-default"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <span className="relative z-10 flex items-center gap-2">
        {label}
      </span>

      {/* Thin proficiency bar on the bottom */}
      <div className="absolute bottom-0 left-0 w-full h-[3px] bg-border-subtle/50">
        <motion.div
          className="h-full bg-gradient-to-r from-cyan-primary to-violet-accent"
          initial={{ width: 0 }}
          whileInView={{ width: `${proficiency}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: index * 0.03 + 0.3 }}
        />
      </div>
    </motion.div>
  );
}
