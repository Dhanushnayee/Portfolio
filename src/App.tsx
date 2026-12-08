/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ThreeCanvas } from './components/ThreeCanvas';
import { CyberCursor } from './components/CyberCursor';
import { Navbar } from './components/Navbar';
import { HeroMasterIntro } from './components/HeroMasterIntro';
import { MasterSelfIntroSection } from './components/MasterSelfIntroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { SkillsSection } from './components/SkillsSection';
import { EducationCertifications } from './components/EducationCertifications';
import { ContactSection } from './components/ContactSection';
import { ResumeViewerModal } from './components/ResumeViewerModal';
import { Project } from './types/portfolio';
import { ArrowUp, FileText, Sparkles } from 'lucide-react';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#06090e] text-slate-100 overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* 1. Futuristic Non-Standard Custom Cursor */}
      <CyberCursor />

      {/* 2. Interactive Three.js WebGL Shader Background */}
      <ThreeCanvas />

      {/* 3. Top Cyber Navbar */}
      <Navbar onOpenResumeModal={() => setIsResumeModalOpen(true)} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* Hero Section with Master 3D Hologram & Speaking Intro */}
        <HeroMasterIntro onOpenResumeModal={() => setIsResumeModalOpen(true)} />

        {/* Master Self Intro Deep-Dive Storytelling */}
        <MasterSelfIntroSection />

        {/* Projects Showcase with Custom 3D Tilt Hover Effects */}
        <ProjectsSection onSelectProject={(p) => setSelectedProject(p)} />

        {/* Core Technical Competencies & Live Python Playground */}
        <SkillsSection />

        {/* Academics (84.2%, 96.4%, 100%), Bootcamps & Certifications */}
        <EducationCertifications />

        {/* Connection Dispatch & Contact Info */}
        <ContactSection onOpenResumeModal={() => setIsResumeModalOpen(true)} />
      </main>

      {/* Floating Bottom Quick Utilities */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            data-cursor-label="TOP"
            className="p-3 rounded-full bg-[#080d17]/85 backdrop-blur-md border border-cyan-500/40 text-cyan-300 hover:text-white hover:bg-cyan-950/60 shadow-[0_0_20px_rgba(0,240,255,0.25)] transition-all animate-in fade-in"
            title="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <button
          onClick={() => setIsResumeModalOpen(true)}
          data-cursor-label="RESUME"
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-xs font-tech tracking-wider shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.6)] hover:scale-105 active:scale-95 transition-all"
        >
          <FileText className="w-4 h-4 fill-slate-950" />
          <span>RESUME</span>
        </button>
      </div>

      {/* Detailed Project Inspection Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Verified Curriculum Vitae Document Modal */}
      <ResumeViewerModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  );
}
