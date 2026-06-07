import React, { useState, useRef, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function GlassCard({ children, className = "", delay = 0 }) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    // Detect touch screens to disable tilt effect
    const checkTouch = () => {
      setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkTouch();
  }, []);

  const handleMouseMove = (e) => {
    if (isTouchDevice || prefersReducedMotion || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    
    // Cursor position relative to card
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });

    // Calculate rotation values
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Max rotation: rotateX: ±3deg, rotateY: ±5deg
    const rotateX = -((y - centerY) / centerY) * 3;
    const rotateY = ((x - centerX) / centerX) * 5;
    
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  // Border style
  const borderBg = isHovered 
    ? 'bg-gradient-to-r from-cyan-primary/40 to-violet-accent/40' 
    : 'bg-border-subtle';

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`rounded-2xl p-[1px] transition-all duration-300 ${borderBg} ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        transform: isHovered && !isTouchDevice && !prefersReducedMotion
          ? `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
        transition: isHovered ? 'none' : 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), background-color 0.3s',
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
    >
      <div 
        className="w-full h-full bg-surface-card/85 backdrop-blur-xl rounded-2xl p-6 md:p-8 overflow-hidden relative flex flex-col justify-between"
        style={{ transform: 'translateZ(10px)' }}
      >
        {/* Spotlight Overlay */}
        {isHovered && !isTouchDevice && !prefersReducedMotion && (
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              background: `radial-gradient(400px circle at ${coords.x}px ${coords.y}px, rgba(34, 211, 238, 0.08), transparent 80%)`,
            }}
          />
        )}

        {/* Content */}
        <div className="relative z-10 w-full h-full flex flex-col justify-between">
          {children}
        </div>
      </div>
    </motion.div>
  );
}
