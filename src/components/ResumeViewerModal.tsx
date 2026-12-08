import React, { useState } from 'react';
import { PERSONAL_INFO, PROJECTS, EDUCATION, TECHNICAL_SKILLS, TRAININGS_AND_WORKSHOPS, CERTIFICATIONS } from '../data/portfolioData';
import { 
  X, 
  Download, 
  ExternalLink, 
  Copy, 
  Check, 
  Mail, 
  Phone, 
  Github, 
  Linkedin, 
  Printer, 
  FileText 
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ResumeViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeViewerModal: React.FC<ResumeViewerModalProps> = ({ isOpen, onClose }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { y: 0.6 }
    });
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-xl animate-in fade-in"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-[#0a0f18] border border-cyan-400/40 shadow-[0_0_60px_rgba(0,240,255,0.3)] z-10 overflow-hidden animate-in zoom-in-95">
        
        {/* Top Control Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-cyan-500/20 bg-[#070b13] shrink-0">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-cyan-400" />
            <div>
              <h3 className="text-base sm:text-lg font-display font-bold text-white">
                Official Curriculum Vitae // Dhanush Mangali
              </h3>
              <p className="text-xs font-tech text-cyan-400">
                Interactive Document • Verified Credentials
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              data-cursor-label="PRINT"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-tech transition-colors"
              title="Print / Save PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>

            <button
              onClick={onClose}
              data-cursor-label="CLOSE"
              className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 transition-colors"
              title="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Document Paper */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-[#070a10] text-slate-200 font-sans print:bg-white print:text-black">
          
          {/* Header Title Section */}
          <div className="border-b border-cyan-500/30 pb-6 text-center space-y-2">
            <h1 className="text-2xl sm:text-3xl font-display font-black tracking-wide text-white print:text-black uppercase">
              DHANUSH MANGALI
            </h1>
            <p className="text-sm font-tech font-bold text-cyan-400 print:text-blue-700 tracking-wider">
              PYTHON FULL STACK DEVELOPER
            </p>

            {/* Direct Redirect Links & Contact Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono pt-3">
              {/* Phone with redirect & copy */}
              <div className="flex items-center gap-1.5 bg-[#0e1626] px-3 py-1 rounded-full border border-slate-800 hover:border-cyan-500/40 transition-colors">
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                <a href={`tel:${PERSONAL_INFO.phone}`} className="hover:text-cyan-300 transition-colors">
                  {PERSONAL_INFO.phone}
                </a>
                <button
                  onClick={() => copyToClipboard(PERSONAL_INFO.phone, 'phone')}
                  className="ml-1 text-slate-400 hover:text-cyan-300"
                  title="Copy Phone"
                >
                  {copiedField === 'phone' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>

              {/* Email with redirect & copy */}
              <div className="flex items-center gap-1.5 bg-[#0e1626] px-3 py-1 rounded-full border border-slate-800 hover:border-cyan-500/40 transition-colors">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-cyan-300 transition-colors">
                  {PERSONAL_INFO.email}
                </a>
                <button
                  onClick={() => copyToClipboard(PERSONAL_INFO.email, 'email')}
                  className="ml-1 text-slate-400 hover:text-cyan-300"
                  title="Copy Email"
                >
                  {copiedField === 'email' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>

              {/* LinkedIn Redirect Link */}
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-label="REDIRECT"
                className="flex items-center gap-1.5 bg-[#0e1626] px-3 py-1 rounded-full border border-slate-800 hover:border-cyan-500/40 text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-cyan-400" />
                <span>linkedin.com/in/{PERSONAL_INFO.linkedinHandle}</span>
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </a>

              {/* GitHub Redirect Link */}
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-label="REDIRECT"
                className="flex items-center gap-1.5 bg-[#0e1626] px-3 py-1 rounded-full border border-slate-800 hover:border-cyan-500/40 text-cyan-300 hover:text-cyan-200 transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-cyan-400" />
                <span>github.com/{PERSONAL_INFO.githubHandle}</span>
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </a>
            </div>
          </div>

          {/* Section: Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-sm font-tech font-bold text-cyan-400 uppercase tracking-widest border-b border-slate-800 pb-1">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-300 text-justify">
              {PERSONAL_INFO.bio} Seeking an entry-level Python Full Stack / Software Developer opportunity to build scalable, secure and user-focused applications.
            </p>
          </div>

          {/* Section: Education */}
          <div className="space-y-3">
            <h2 className="text-sm font-tech font-bold text-cyan-400 uppercase tracking-widest border-b border-slate-800 pb-1">
              EDUCATION
            </h2>
            <div className="space-y-2.5 text-xs sm:text-sm">
              {EDUCATION.map((edu, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-1.5 border-b border-slate-900">
                  <div>
                    <span className="font-bold text-white">{edu.degree}</span>
                    <span className="text-slate-400"> — {edu.institution}</span>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="text-slate-400">{edu.period}</span>
                    <span className="font-bold text-cyan-300">{edu.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Projects */}
          <div className="space-y-4">
            <h2 className="text-sm font-tech font-bold text-cyan-400 uppercase tracking-widest border-b border-slate-800 pb-1">
              PROJECTS
            </h2>

            {PROJECTS.map((proj) => (
              <div key={proj.id} className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-bold text-sm sm:text-base text-white">
                    {proj.title} <span className="font-normal text-cyan-400 text-xs">— {proj.tagline}</span>
                  </div>
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-cyan-400 hover:underline flex items-center gap-1"
                  >
                    <span>Source Code</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <ul className="list-disc list-outside pl-4 space-y-1 text-xs text-slate-300">
                  {proj.features.map((feat, fIdx) => (
                    <li key={fIdx} className="leading-relaxed">
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Section: Technical Skills */}
          <div className="space-y-2">
            <h2 className="text-sm font-tech font-bold text-cyan-400 uppercase tracking-widest border-b border-slate-800 pb-1">
              TECHNICAL SKILLS
            </h2>
            <div className="space-y-1.5 text-xs leading-relaxed">
              <p><strong className="text-white">Frontend:</strong> HTML5, CSS3, JavaScript (ES6+), React.js, Responsive Web Design, DOM, Forms, UI Development</p>
              <p><strong className="text-white">Backend:</strong> Python, Backend Development Concepts, REST API Concepts, Frontend-Backend Integration</p>
              <p><strong className="text-white">Database:</strong> SQL, DBMS, Relational Database Concepts, CRUD Operations, Database Fundamentals</p>
              <p><strong className="text-white">Web Development:</strong> Full Stack Web Development, Web Application Development, API Integration, User-Oriented Design</p>
              <p><strong className="text-white">AI & Applications:</strong> AI Applications, AI-enabled Systems, Real-Time Monitoring Concepts, IoMT</p>
              <p><strong className="text-white">Tools & Practices:</strong> Git/GitHub, VS Code, Debugging, Responsive Design, Version Control Concepts</p>
            </div>
          </div>

          {/* Section: Trainings & Workshops */}
          <div className="space-y-2">
            <h2 className="text-sm font-tech font-bold text-cyan-400 uppercase tracking-widest border-b border-slate-800 pb-1">
              TRAININGS & WORKSHOPS
            </h2>
            <div className="space-y-1.5 text-xs">
              {TRAININGS_AND_WORKSHOPS.map((t, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <span className="font-semibold text-white">{t.title}</span>
                    <span className="text-slate-400"> — {t.organization}</span>
                  </div>
                  <span className="text-slate-400 font-mono text-[11px]">{t.duration}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Certifications */}
          <div className="space-y-2">
            <h2 className="text-sm font-tech font-bold text-cyan-400 uppercase tracking-widest border-b border-slate-800 pb-1">
              CERTIFICATIONS
            </h2>
            <ul className="list-disc list-outside pl-4 space-y-1 text-xs text-slate-300">
              {CERTIFICATIONS.map((cert, idx) => (
                <li key={idx}>
                  <strong className="text-white">{cert.title}</strong> — {cert.issuer}
                </li>
              ))}
            </ul>
          </div>

          {/* Section: Career Objective */}
          <div className="space-y-1 pt-2">
            <h2 className="text-sm font-tech font-bold text-cyan-400 uppercase tracking-widest border-b border-slate-800 pb-1">
              CAREER OBJECTIVE
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              {PERSONAL_INFO.careerObjective}
            </p>
          </div>

        </div>

        {/* Modal Bottom CTA */}
        <div className="px-6 py-4 border-t border-cyan-500/20 bg-[#070b13] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <span className="text-xs font-tech text-slate-400">
            Available for immediate recruitment & software internships.
          </span>
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-tech tracking-wider transition-all"
            >
              CONTACT DHANUSH VIA EMAIL
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
