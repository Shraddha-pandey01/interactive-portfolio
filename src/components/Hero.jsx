import React, { useRef, useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { profile } from '../data/portfolio';
import TypewriterText from '../ui/TypewriterText';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';
import { MagnetizeButton } from '@/components/ui/magnetize-button';
import { SplineScene } from '@/components/ui/splite';
import Threads from './ui/Threads';

// Custom Hook for Magnetic Button Effect
function useMagnetic(isTouchDevice, prefersReducedMotion) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (isTouchDevice || prefersReducedMotion || !ref.current) return;
    const { clientX, clientY } = e;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = clientX - centerX;
    const dy = clientY - centerY;
    const dist = Math.hypot(dx, dy);

    if (dist < 80) {
      // Pull slightly towards cursor (max 8px translation)
      setPosition({ x: dx * 0.15, y: dy * 0.15 });
    } else {
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return { ref, position, handleMouseMove, handleMouseLeave };
}

export default function Hero() {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const viewProjectsBtn = useMagnetic(isTouchDevice, prefersReducedMotion);
  const downloadBtn = useMagnetic(isTouchDevice, prefersReducedMotion);
  const connectBtn = useMagnetic(isTouchDevice, prefersReducedMotion);

  const words = profile.name.split(' ');

  const titleContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2
      }
    }
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen w-full flex items-center justify-center pt-24 px-6 md:px-12 overflow-hidden z-10"
    >
      {/* Background WebGL Threads */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <Threads
          amplitude={1}
          distance={0}
          enableMouseInteraction={true}
          color={[0.15, 0.8, 0.9]}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column - Core Pitch */}
        <div className="lg:col-span-7 text-left flex flex-col justify-center">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-primary block mb-3"
          >
            Backend Engineer · MERN Stack · AI Explorer
          </motion.span>

          <motion.div 
            variants={titleContainerVariants}
            initial="hidden"
            animate="visible"
            className="mb-4"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-display text-text-primary tracking-tight leading-[1.1]">
              {words.map((word, idx) => (
                <span key={idx} className="inline-block mr-3 select-none">
                  {idx === words.length - 1 ? (
                    <span className="bg-gradient-to-r from-cyan-primary via-glow-highlight to-violet-accent bg-clip-text text-transparent">
                      {word}
                    </span>
                  ) : word}
                </span>
              ))}
            </h1>
          </motion.div>

          {/* Typewriter Role subtitle */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="h-8 mb-6 flex items-center"
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-text-muted mr-2">I am a</span>
            <TypewriterText words={profile.roles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="text-text-muted text-base md:text-lg leading-relaxed max-w-xl mb-10"
          >
            {profile.tagline}
          </motion.p>

          {/* Call to Actions Row */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-wrap items-center gap-4 mb-10"
          >
            {/* View Projects Button */}
            <div
              ref={viewProjectsBtn.ref}
              onMouseMove={viewProjectsBtn.handleMouseMove}
              onMouseLeave={viewProjectsBtn.handleMouseLeave}
              className="transition-transform duration-200"
              style={{
                transform: `translate3d(${viewProjectsBtn.position.x}px, ${viewProjectsBtn.position.y}px, 0)`
              }}
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group relative flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-primary to-violet-accent text-sm font-bold text-text-primary shadow-lg shadow-cyan-primary/10 hover:shadow-cyan-primary/25 hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span>View Projects</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
              </a>
            </div>

            {/* Download Resume Button */}
            <div
              ref={downloadBtn.ref}
              onMouseMove={downloadBtn.handleMouseMove}
              onMouseLeave={downloadBtn.handleMouseLeave}
              className="transition-transform duration-200"
              style={{
                transform: `translate3d(${downloadBtn.position.x}px, ${downloadBtn.position.y}px, 0)`
              }}
            >
              <button
                onClick={() => window.open('/resume.pdf', '_blank')}
                className="group relative flex items-center gap-2 px-6 py-3.5 rounded-xl border border-border-subtle hover:border-cyan-primary bg-bg-base/20 hover:bg-cyan-primary/5 text-sm font-bold text-text-primary transition-all duration-300 overflow-hidden"
              >
                <Download size={16} className="text-cyan-primary group-hover:translate-y-0.5 transition-transform" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Contact Me Button */}
            <div
              ref={connectBtn.ref}
              onMouseMove={connectBtn.handleMouseMove}
              onMouseLeave={connectBtn.handleMouseLeave}
              className="transition-transform duration-200"
              style={{
                transform: `translate3d(${connectBtn.position.x}px, ${connectBtn.position.y}px, 0)`
              }}
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group relative flex items-center gap-2 px-6 py-3.5 rounded-xl border border-border-subtle hover:border-cyan-primary bg-bg-base/20 hover:bg-cyan-primary/5 text-sm font-bold text-text-primary transition-all duration-300 overflow-hidden"
              >
                <Mail size={16} className="text-cyan-primary" />
                <span>Contact Me</span>
              </a>
            </div>
          </motion.div>

          {/* Social Links Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="flex items-center gap-6"
          >
            <a 
              href={profile.github} 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-cyan-primary transition-colors duration-300 flex items-center gap-1 text-sm font-medium"
            >
              <GithubIcon size={16} />
              <span>GitHub</span>
            </a>
            <a 
              href={profile.linkedin} 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-cyan-primary transition-colors duration-300 flex items-center gap-1 text-sm font-medium"
            >
              <LinkedinIcon size={16} />
              <span>LinkedIn</span>
            </a>
            <a 
              href={`mailto:${profile.email}`} 
              className="hover:text-cyan-primary transition-colors duration-300 flex items-center gap-1 text-sm font-medium"
            >
              <Mail size={16} />
              <span>Email</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column - Interactive 3D Mascot */}
        <div className="lg:col-span-5 relative w-full flex justify-center items-center h-full min-h-[400px] lg:min-h-0">
          {/* Backing Violet/Pink glowing orb */}
          <div className="absolute w-[350px] h-[350px] rounded-full bg-pink-500/10 blur-[90px] pointer-events-none z-0" />
          <div className="absolute w-[300px] h-[300px] rounded-full bg-violet-accent/15 blur-[80px] pointer-events-none z-0" />

          {/* Interactive SplineScene (with Girl-on-Cloud mascot) */}
          <div className="w-full h-[400px] md:h-[450px] relative z-10 flex items-center justify-center">
            <SplineScene 
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>
        </div>

      </div>
    </section>
  );
}