import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { profile } from '../data/portfolio';
import AvailableBadge from '../ui/AvailableBadge';
import BorderGlow from './ui/BorderGlow';

const navLinks = [
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Education', id: 'education' },
  { name: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isOpen, setIsOpen] = useState(false);

  // Monitor scroll height to apply glassmorphic effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Monitor section intersections to update active nav link
  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'education', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // check when element occupies central portion
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    
    // special case for home (logo click)
    const targetId = id === 'logo' ? 'home' : id;
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const triggerDownloadResume = () => {
    window.open('/resume.pdf', '_blank');
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-transparent py-2 px-4 md:px-8' : 'bg-transparent py-4 px-4 md:px-8'}`}>
        <div className="max-w-7xl mx-auto w-full">
          <BorderGlow
            edgeSensitivity={30}
            glowColor="190 80 50"
            backgroundColor="rgba(11, 13, 19, 0.75)"
            borderRadius={20}
            glowRadius={30}
            glowIntensity={0.8}
            coneSpread={25}
            animated={true}
            colors={['#22D3EE', '#0EA5E9', '#7C3AED']}
            className="w-full backdrop-blur-xl border border-border-subtle/50 shadow-lg"
          >
            <div className="px-6 py-3.5 flex items-center justify-between">
              {/* Logo */}
              <a 
                href="#home" 
                onClick={(e) => handleLinkClick(e, 'logo')} 
                className="text-xl font-bold font-display text-text-primary hover:text-cyan-primary transition-colors duration-300"
              >
                S<span className="text-cyan-primary">.</span>
              </a>

              {/* Desktop Navigation Links */}
              <div className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`text-sm font-semibold transition-colors duration-300 relative py-1 ${
                      activeSection === link.id ? 'text-cyan-primary' : 'text-text-muted hover:text-text-primary'
                    }`}
                  >
                    {link.name}
                    {activeSection === link.id && (
                      <motion.span 
                        layoutId="activeNavIndicator" 
                        className="absolute bottom-0 left-0 w-full h-[2px] bg-cyan-primary rounded-full" 
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                ))}
              </div>

              {/* Right Side Call to Actions */}
              <div className="hidden md:flex items-center gap-4">
                <AvailableBadge text="Open to Work" className="hidden xl:inline-flex" />
                
                <button
                  onClick={triggerDownloadResume}
                  className="flex items-center gap-2 px-4 py-2 border border-border-subtle rounded-xl text-xs font-semibold text-text-primary hover:border-cyan-primary hover:bg-cyan-primary/5 transition-all duration-300"
                >
                  <Download size={14} className="text-cyan-primary" />
                  <span>Resume</span>
                </button>
              </div>

              {/* Mobile Menu Toggle button */}
              <div className="flex items-center gap-4 md:hidden">
                <button
                  onClick={triggerDownloadResume}
                  className="flex items-center justify-center p-2 border border-border-subtle rounded-xl text-text-primary hover:border-cyan-primary hover:bg-cyan-primary/5 transition-all duration-300"
                  title="Download Resume"
                >
                  <Download size={14} className="text-cyan-primary" />
                </button>
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="p-2 border border-border-subtle rounded-xl text-text-muted hover:text-text-primary hover:border-cyan-primary transition-all duration-300"
                  aria-label="Toggle menu"
                >
                  {isOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              </div>
            </div>
          </BorderGlow>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed top-[76px] left-0 w-full z-45 md:hidden bg-bg-base/95 backdrop-blur-xl border-b border-border-subtle overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`text-lg font-medium transition-colors duration-300 ${
                    activeSection === link.id ? 'text-cyan-primary pl-2 border-l-2 border-cyan-primary' : 'text-text-muted'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <div className="h-[1px] bg-border-subtle w-full my-2" />
              <div className="flex items-center justify-between">
                <AvailableBadge text="Open to Opportunities" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}