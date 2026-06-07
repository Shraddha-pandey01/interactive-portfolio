import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Exploring from './components/Exploring';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AuroraBackground from './ui/AuroraBackground';
import Particles from './components/ui/Particles';

export default function App() {
  return (
    <div className="relative min-h-screen w-full bg-bg-base text-text-primary overflow-x-hidden font-body selection:bg-cyan-primary/20 selection:text-cyan-primary">
      
      {/* Noise overlay for analog warmth */}
      <div className="noise-overlay" />
      
      {/* Dynamic Animated Aurora Gradient Blobs */}
      <AuroraBackground />
      
      {/* Main Content Sections */}
      <div className="relative z-10 w-full flex flex-col items-center">
        <Navbar />
        
        <main className="w-full">
          <Hero />
          
          {/* Grouped sections with background WebGL Particles (excluding first page/Hero) */}
          <div className="relative w-full overflow-hidden">
            <div className="absolute inset-0 z-0 pointer-events-none">
              <Particles
                particleColors={["#ffffff"]}
                particleCount={300}
                particleSpread={10}
                speed={0.1}
                particleBaseSize={100}
                moveParticlesOnHover={false}
                alphaParticles={false}
                disableRotation={false}
              />
            </div>
            
            <div className="relative z-10 w-full">
              <About />
              <Skills />
              <Projects />
              <Certifications />
              <Education />
              <Exploring />
              <Contact />
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
