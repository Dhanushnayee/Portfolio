import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  FileText, 
  Github, 
  Linkedin, 
  Menu, 
  X, 
  Terminal, 
  Download, 
  Sparkles,
  ExternalLink 
} from 'lucide-react';

interface NavbarProps {
  onOpenResumeModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResumeModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['hero', 'intro', 'projects', 'skills', 'education', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'hero', label: 'Overview' },
    { id: 'intro', label: 'Master Intro' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Tech Stack' },
    { id: 'education', label: 'Education & Certs' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#06090e]/85 backdrop-blur-md border-b border-cyan-500/20 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          className="flex items-center gap-3 group"
          data-cursor-label="HOME"
        >
          <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border border-cyan-400/40 flex items-center justify-center overflow-hidden group-hover:border-cyan-300 transition-colors">
            <span className="font-tech text-cyan-400 font-bold text-sm tracking-wider">DM</span>
            <div className="absolute inset-0 bg-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-white tracking-wide text-sm sm:text-base">
                DHANUSH MANGALI
              </span>
              <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-code bg-cyan-950/60 text-cyan-300 border border-cyan-500/30">
                v2.6
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-cyan-400 font-tech">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>PYTHON FULL STACK DEVELOPER</span>
            </div>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-1 bg-[#090e18]/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-cyan-500/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              data-cursor-label="NAV"
              className={`px-3 py-1 text-xs font-medium rounded-full transition-all duration-200 ${
                activeSection === link.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 shadow-[0_0_12px_rgba(0,240,255,0.2)]'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions & Social Links */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-label="GITHUB"
            className="p-2 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-cyan-950/30 border border-transparent hover:border-cyan-500/30 transition-all"
            title="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-label="LINKEDIN"
            className="p-2 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-cyan-950/30 border border-transparent hover:border-cyan-500/30 transition-all"
            title="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          {/* Interactive Resume Modal Button */}
          <button
            onClick={onOpenResumeModal}
            data-cursor-label="RESUME"
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-600/30 text-cyan-300 text-xs font-semibold border border-cyan-400/40 hover:border-cyan-300 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all"
          >
            <FileText className="w-3.5 h-3.5 text-cyan-400" />
            <span>Interactive Resume</span>
          </button>
        </div>

        {/* Mobile menu hamburger toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenResumeModal}
            className="p-2 rounded-lg bg-cyan-950/40 text-cyan-300 border border-cyan-500/30 text-xs"
            title="View Resume"
          >
            <FileText className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-300 bg-slate-900/60 border border-slate-700 hover:border-cyan-500/50"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-cyan-400" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#070b12]/95 backdrop-blur-xl border-b border-cyan-500/20 px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                activeSection === link.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                  : 'text-slate-300 hover:bg-slate-800/50'
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResumeModal();
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/20 text-cyan-300 text-xs font-semibold border border-cyan-400/40 w-full justify-center"
            >
              <FileText className="w-4 h-4" />
              <span>Open Interactive Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
