import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Copy, Check, Send, AlertTriangle } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';
import emailjs from '@emailjs/browser';
import { profile } from '../data/portfolio';
import AvailableBadge from '../ui/AvailableBadge';
import GlassCard from '../ui/GlassCard';

export default function Contact() {
  const formRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [formStatus, setFormStatus] = useState({ state: 'idle', message: '' }); // idle | sending | success | error

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus({ state: 'sending', message: 'Sending message...' });

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'placeholder_service_id';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'placeholder_template_id';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'placeholder_public_key';

    const hasKeys = 
      import.meta.env.VITE_EMAILJS_SERVICE_ID && 
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID && 
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!hasKeys) {
      // Fallback local timeout simulation
      setTimeout(() => {
        setFormStatus({ state: 'success', message: 'Message sent successfully (Simulated)!' });
        formRef.current.reset();
        setTimeout(() => setFormStatus({ state: 'idle', message: '' }), 5000);
      }, 1500);
      return;
    }

    emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
      .then(() => {
        setFormStatus({ state: 'success', message: 'Message sent successfully!' });
        formRef.current.reset();
        setTimeout(() => setFormStatus({ state: 'idle', message: '' }), 5000);
      }, (error) => {
        setFormStatus({ state: 'error', message: `Failed to send: ${error.text || 'Unknown error'}` });
      });
  };

  return (
    <section 
      id="contact" 
      className="relative w-full py-20 md:py-28 overflow-hidden z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-12 md:mb-16 text-left">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-primary block mb-2">
            CONTACT
          </span>
          <motion.div
            initial={{ clipPath: 'polygon(0 0, 0 100%, 0 100%, 0 0)' }}
            whileInView={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display text-text-primary bg-gradient-to-r from-cyan-primary via-glow-highlight to-violet-accent bg-clip-text text-transparent inline-block pb-1">
              Get In Touch
            </h2>
          </motion.div>
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Info Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 text-left"
          >
            <div className="mb-6">
              <AvailableBadge text="Available for new opportunities" />
            </div>
            
            <p className="text-text-muted text-base md:text-lg leading-relaxed mb-10">
              Have a project in mind, want to collaborate, or just have a technical question about backend design? Feel free to reach out. I'm always open to discussing system architectures, MERN development, or AI automations.
            </p>

            <div className="space-y-6 mb-10">
              {/* Copy Email Action */}
              <div className="flex items-center gap-4 group">
                <div className="p-2 rounded-lg bg-surface-elevated text-cyan-primary">
                  <Mail size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold tracking-wider text-text-muted uppercase">Email Me</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-text-primary">{profile.email}</span>
                    <button 
                      onClick={handleCopyEmail}
                      className="p-1 rounded hover:bg-surface-elevated text-text-muted hover:text-cyan-primary transition-colors"
                      title="Copy Email"
                    >
                      {copied ? <Check size={14} className="text-success-green" /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>
              </div>

              {/* LinkedIn Link */}
              <a 
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 group hover:text-cyan-primary transition-colors duration-300"
              >
                <div className="p-2 rounded-lg bg-surface-elevated text-cyan-primary">
                  <LinkedinIcon size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold tracking-wider text-text-muted uppercase">LinkedIn</span>
                  <span className="text-sm font-semibold text-text-primary group-hover:text-cyan-primary transition-colors">Connect with me</span>
                </div>
              </a>

              {/* GitHub Link */}
              <a 
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 group hover:text-cyan-primary transition-colors duration-300"
              >
                <div className="p-2 rounded-lg bg-surface-elevated text-cyan-primary">
                  <GithubIcon size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold tracking-wider text-text-muted uppercase">GitHub</span>
                  <span className="text-sm font-semibold text-text-primary group-hover:text-cyan-primary transition-colors">Check my code</span>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Form Card */}
          <div className="lg:col-span-7">
            <GlassCard className="p-6 md:p-8">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 text-left">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="user_name" className="text-xs font-bold uppercase tracking-wider text-text-muted">Name</label>
                    <input 
                      type="text" 
                      id="user_name" 
                      name="user_name" 
                      required 
                      className="px-4 py-3 bg-bg-base/50 border border-border-subtle hover:border-cyan-primary/50 focus:border-cyan-primary rounded-xl text-sm text-text-primary transition-colors"
                      placeholder="Your Name"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="user_email" className="text-xs font-bold uppercase tracking-wider text-text-muted">Email</label>
                    <input 
                      type="email" 
                      id="user_email" 
                      name="user_email" 
                      required 
                      className="px-4 py-3 bg-bg-base/50 border border-border-subtle hover:border-cyan-primary/50 focus:border-cyan-primary rounded-xl text-sm text-text-primary transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                {/* Message TextArea */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-text-muted">Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    required 
                    rows="5"
                    className="px-4 py-3 bg-bg-base/50 border border-border-subtle hover:border-cyan-primary/50 focus:border-cyan-primary rounded-xl text-sm text-text-primary transition-colors resize-none"
                    placeholder="Hello, I would like to build..."
                  />
                </div>

                <AnimatePresence>
                  {formStatus.state !== 'idle' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className={`p-3 rounded-lg text-xs font-semibold flex items-center gap-2 ${
                        formStatus.state === 'success' 
                          ? 'bg-success-green/10 text-success-green border border-success-green/20' 
                          : formStatus.state === 'sending'
                            ? 'bg-cyan-primary/10 text-cyan-primary border border-cyan-primary/20'
                            : 'bg-red-500/10 text-red-400 border border-red-500/20'
                      }`}
                    >
                      {formStatus.state === 'error' && <AlertTriangle size={14} />}
                      <span>{formStatus.message}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={formStatus.state === 'sending'}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-primary to-violet-accent text-sm font-semibold text-text-primary hover:shadow-lg hover:shadow-cyan-primary/10 transition-all duration-300 disabled:opacity-50"
                >
                  <Send size={16} />
                  <span>{formStatus.state === 'sending' ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}