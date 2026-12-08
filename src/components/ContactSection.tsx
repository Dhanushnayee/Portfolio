import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Send, 
  Check, 
  Copy, 
  FileText, 
  Sparkles, 
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ContactSectionProps {
  onOpenResumeModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResumeModal }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    confetti({ particleCount: 30, spread: 60, origin: { y: 0.8 } });
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.message) return;
    setIsSubmitted(true);
    confetti({ particleCount: 70, spread: 80, origin: { y: 0.7 } });
    
    // Also trigger mailto with the draft
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=Opportunity from ${encodeURIComponent(formData.name || 'Recruiter')}&body=${encodeURIComponent(formData.message + '\n\nSender Email: ' + formData.email)}`;
    window.location.href = mailtoUrl;

    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 font-tech text-xs tracking-wider">
            <Mail className="w-3.5 h-3.5 text-cyan-400" />
            <span>ESTABLISH CONNECTION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Touch</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Seeking an entry-level Python Full Stack Developer or Software Engineer role. Open to discussing full-time opportunities, high-impact projects, or engineering collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contact Cards & Socials */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Phone Card with Click-to-Call & Copy */}
            <div className="p-5 rounded-2xl bg-[#090d16]/90 border border-cyan-500/20 hover:border-cyan-400/50 transition-all backdrop-blur-xl group">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-tech text-slate-400 uppercase tracking-wider">Direct Phone</span>
                    <a
                      href={`tel:${PERSONAL_INFO.phone}`}
                      className="block text-base font-bold text-white group-hover:text-cyan-300 transition-colors"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                  data-cursor-label="COPY"
                  className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-cyan-300 border border-slate-800 hover:border-cyan-500/40 transition-colors"
                  title="Copy Phone Number"
                >
                  {copiedKey === 'phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Email Card with Click-to-Email & Copy */}
            <div className="p-5 rounded-2xl bg-[#090d16]/90 border border-cyan-500/20 hover:border-cyan-400/50 transition-all backdrop-blur-xl group">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-3 rounded-xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <span className="text-[11px] font-tech text-slate-400 uppercase tracking-wider">Email Address</span>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="block text-sm sm:text-base font-bold text-white group-hover:text-cyan-300 transition-colors truncate"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                  data-cursor-label="COPY"
                  className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-cyan-300 border border-slate-800 hover:border-cyan-500/40 transition-colors shrink-0 ml-2"
                  title="Copy Email Address"
                >
                  {copiedKey === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Social Redirects: LinkedIn & GitHub */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-label="LINKEDIN"
                className="p-4 rounded-xl bg-[#090d16]/90 border border-slate-800 hover:border-cyan-400/50 hover:bg-cyan-950/20 transition-all group flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <Linkedin className="w-5 h-5 text-cyan-400" />
                  <span className="text-xs font-tech font-bold text-white group-hover:text-cyan-300">
                    LinkedIn
                  </span>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400" />
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-label="GITHUB"
                className="p-4 rounded-xl bg-[#090d16]/90 border border-slate-800 hover:border-cyan-400/50 hover:bg-cyan-950/20 transition-all group flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <Github className="w-5 h-5 text-cyan-400" />
                  <span className="text-xs font-tech font-bold text-white group-hover:text-cyan-300">
                    GitHub
                  </span>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-400" />
              </a>
            </div>

            {/* Resume Callout Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-cyan-950/40 to-blue-950/40 border border-cyan-500/30 backdrop-blur-xl space-y-3">
              <div className="flex items-center gap-2 text-cyan-300 font-tech text-xs uppercase font-bold">
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>CURRICULUM VITAE READY</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Need an offline copy or formatted PDF for interview rounds? View or download the verified resume directly.
              </p>
              <button
                onClick={onOpenResumeModal}
                data-cursor-label="RESUME"
                className="w-full py-2.5 rounded-xl bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 border border-cyan-400/40 text-xs font-tech font-bold transition-all shadow-[0_0_15px_rgba(0,240,255,0.15)] flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>OPEN INTERACTIVE RESUME</span>
              </button>
            </div>

          </div>

          {/* Right Column: Dispatch Transmission Terminal */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#090d16]/95 border border-cyan-500/30 backdrop-blur-xl shadow-2xl space-y-5">
              
              <div className="flex items-center justify-between pb-3 border-b border-cyan-500/20">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-cyan-400" />
                  <span className="font-tech text-xs text-cyan-300 font-bold uppercase tracking-wider">
                    TRANSMISSION DISPATCH // SEND MESSAGE
                  </span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400">
                  SECURE CHANNEL READY
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-tech text-slate-300">Your Name / Organization</label>
                    <input
                      type="text"
                      placeholder="e.g. Sarah Jenkins (Tech Recruiter)"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#05080f] border border-slate-800 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 text-xs transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-tech text-slate-300">Your Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#05080f] border border-slate-800 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 text-xs transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-tech text-slate-300">Opportunity or Message *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Hi Dhanush, we reviewed your MediQueue AI project and full-stack background and would like to connect regarding a developer role..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#05080f] border border-slate-800 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 text-xs transition-colors resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    data-cursor-label="DISPATCH"
                    className="w-full sm:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs font-tech tracking-wider transition-all shadow-[0_0_25px_rgba(0,240,255,0.3)] flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>DISPATCH MESSAGE TO DHANUSH</span>
                  </button>
                </div>

                {isSubmitted && (
                  <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs font-tech flex items-center gap-2 animate-in fade-in">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Message transmission initiated! Client mail dispatcher triggered.</span>
                  </div>
                )}
              </form>

            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-tech text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-slate-300 font-bold">DHANUSH MANGALI</span>
            <span>• PYTHON FULL STACK DEVELOPER</span>
          </div>
          <div className="flex items-center gap-6">
            <a href={PERSONAL_INFO.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 transition-colors">
              GitHub
            </a>
            <a href={PERSONAL_INFO.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-300 transition-colors">
              LinkedIn
            </a>
            <button onClick={onOpenResumeModal} className="hover:text-cyan-300 transition-colors">
              Resume
            </button>
          </div>
          <div className="text-[11px] text-slate-500 font-mono">
            © {new Date().getFullYear()} Dhanush Mangali • Built with 3D WebGL Shaders & React
          </div>
        </div>

      </div>
    </section>
  );
};
