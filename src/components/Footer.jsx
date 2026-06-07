import React from 'react';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';
import { profile } from '../data/portfolio';

export default function Footer() {
  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="relative w-full border-t border-border-subtle bg-bg-base py-8 md:py-10 z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Tech tags */}
        <div className="text-xs md:text-sm text-text-muted select-none">
          Built with <span className="text-cyan-primary">Node.js</span> · <span className="text-cyan-primary">React</span> · <span className="text-violet-accent">Love</span>
        </div>

        {/* Center: Copyright */}
        <div className="text-xs md:text-sm text-text-muted">
          &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
        </div>

        {/* Right Side: Social links */}
        <div className="flex items-center gap-5 text-text-muted">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-cyan-primary transition-colors duration-300"
            aria-label="GitHub Profile"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-cyan-primary transition-colors duration-300"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="hover:text-cyan-primary transition-colors duration-300"
            aria-label="Send Email"
          >
            <Mail size={18} />
          </a>
        </div>

      </div>
    </footer>
  );
}
