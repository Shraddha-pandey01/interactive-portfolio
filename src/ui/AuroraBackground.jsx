import React from 'react';
import { motion } from 'framer-motion';

export default function AuroraBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Blob 1 - Cyan */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full blur-[130px] opacity-10 bg-gradient-to-r from-cyan-primary to-glow-highlight"
        style={{
          left: '10%',
          top: '20%',
        }}
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -80, 50, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Blob 2 - Violet */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full blur-[140px] opacity-[0.08] bg-gradient-to-r from-violet-accent to-glow-highlight"
        style={{
          right: '10%',
          bottom: '10%',
        }}
        animate={{
          x: [0, -120, 60, 0],
          y: [0, 70, -60, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Subtle bottom glow to anchor contact section */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[150px] bg-gradient-to-t from-violet-accent/5 to-transparent blur-[80px]" />
    </div>
  );
}
