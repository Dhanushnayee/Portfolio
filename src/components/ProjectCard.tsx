import React, { useState, useRef } from 'react';
import { Project } from '../types/portfolio';
import { 
  ExternalLink, 
  Github, 
  Sparkles, 
  ChevronRight, 
  Layers, 
  Cpu, 
  Activity, 
  Maximize2 
} from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelectProject: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onSelectProject }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setTilt({
      x: -(y / (rect.height / 2)) * 8,
      y: (x / (rect.width / 2)) * 8,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelectProject(project)}
      data-cursor-label="INSPECT"
      className="group relative rounded-2xl cursor-pointer transition-all duration-300"
      style={{
        perspective: '1200px',
      }}
    >
      {/* 3D Tilt Wrapper */}
      <div
        className="relative rounded-2xl p-[1px] bg-gradient-to-b from-cyan-500/30 via-slate-800/40 to-cyan-500/10 group-hover:from-cyan-400 group-hover:to-blue-500 transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.6)] group-hover:shadow-[0_0_40px_rgba(0,240,255,0.3)]"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateZ(${isHovered ? 12 : 0}px)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Card Content Interior */}
        <div className="relative rounded-2xl bg-[#090e17]/95 border border-cyan-500/20 group-hover:border-cyan-400/50 p-6 flex flex-col justify-between h-full backdrop-blur-xl overflow-hidden">
          
          {/* Neon Running Border Beam on Hover */}
          {isHovered && (
            <div className="absolute inset-0 pointer-events-none rounded-2xl border-2 border-cyan-400/60 shadow-[inset_0_0_20px_rgba(0,240,255,0.2)] animate-pulse" />
          )}

          {/* Top Bar with Category & Project Index */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 group-hover:animate-ping" />
              <span className="font-tech text-xs uppercase tracking-wider text-cyan-400">
                {project.category}
              </span>
            </div>
            <span className="font-code text-xs text-slate-500 group-hover:text-cyan-300 transition-colors">
              [0{index + 1} // ARCH]
            </span>
          </div>

          {/* Project Preview Image with Scanlines and Cyber Zoom */}
          <div className="relative my-4 h-48 sm:h-52 rounded-xl overflow-hidden border border-cyan-500/20 bg-[#060a12]">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-95 group-hover:brightness-110"
            />
            {/* Hologram scanline */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent opacity-0 group-hover:opacity-100 animate-scanline pointer-events-none" />

            {/* Inspect Overlay Badge */}
            <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md bg-[#070b13]/85 backdrop-blur-md border border-cyan-500/30 text-[11px] font-tech text-cyan-300 flex items-center gap-1.5 opacity-90 group-hover:opacity-100 group-hover:border-cyan-400 transition-all shadow-md">
              <Maximize2 className="w-3 h-3 text-cyan-400" />
              <span>DETAILS & ARCHITECTURE</span>
            </div>
          </div>

          {/* Project Title and Tagline */}
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center justify-between">
              <span>{project.title}</span>
              <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
            </h3>
            <p className="text-xs font-tech text-cyan-400/90 font-medium">
              {project.tagline}
            </p>
            <p className="text-slate-300 text-sm line-clamp-3 leading-relaxed pt-1">
              {project.description}
            </p>
          </div>

          {/* Key Metrics Chips */}
          <div className="grid grid-cols-2 gap-2 my-4 pt-2 border-t border-slate-800/80">
            {project.metrics.slice(0, 2).map((m, idx) => (
              <div key={idx} className="p-2 rounded-lg bg-[#070d17]/80 border border-slate-800 font-tech">
                <div className="text-[10px] text-slate-400 uppercase">{m.label}</div>
                <div className="text-base font-bold text-cyan-300">{m.value}</div>
              </div>
            ))}
          </div>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded text-[10px] font-code bg-slate-900/90 text-slate-300 border border-slate-800 group-hover:border-cyan-500/30 group-hover:text-cyan-200 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Card Footer with Direct Action Buttons */}
          <div className="flex items-center justify-between pt-5 mt-4 border-t border-slate-800/80 text-xs">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelectProject(project);
              }}
              className="text-cyan-400 hover:text-cyan-200 font-tech font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
            >
              <span>INSPECT ARCHITECTURE</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center gap-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                data-cursor-label="CODE"
                className="p-1.5 rounded-lg bg-slate-900 hover:bg-cyan-950 text-slate-400 hover:text-cyan-300 border border-slate-800 hover:border-cyan-500/40 transition-colors"
                title="View GitHub Repository"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
