import React from 'react';
import { EDUCATION, TRAININGS_AND_WORKSHOPS, CERTIFICATIONS, INTERESTS } from '../data/portfolioData';
import { 
  GraduationCap, 
  Award, 
  Briefcase, 
  BookOpen, 
  CheckCircle, 
  Sparkles, 
  Star,
  Gamepad2,
  BrainCircuit,
  Compass
} from 'lucide-react';

export const EducationCertifications: React.FC = () => {
  return (
    <section id="education" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 font-tech text-xs tracking-wider">
            <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
            <span>ACADEMICS & CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white">
            Education, <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Certifications & Trainings</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Verified academic milestones with distinction grades, extensive full-stack bootcamps, and specialized AI accreditations.
          </p>
        </div>

        {/* Education Timeline Cards */}
        <div className="mb-20">
          <h3 className="text-xl font-display font-bold text-white mb-6 flex items-center gap-2.5">
            <GraduationCap className="w-5 h-5 text-cyan-400" />
            <span>Academic Qualifications</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EDUCATION.map((edu, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl p-6 bg-[#090d16]/90 border border-cyan-500/20 hover:border-cyan-400/50 transition-all duration-300 backdrop-blur-xl group hover:shadow-[0_0_30px_rgba(0,240,255,0.2)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-tech font-semibold bg-cyan-950/70 text-cyan-300 border border-cyan-500/30">
                      {edu.badge}
                    </span>
                    <span className="font-code text-xs text-slate-400">
                      {edu.period}
                    </span>
                  </div>

                  <div className="pt-4 space-y-2">
                    <h4 className="text-base sm:text-lg font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {edu.degree}
                    </h4>
                    <p className="text-xs font-tech text-cyan-400 font-medium">
                      {edu.institution}
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed pt-2">
                      {edu.details}
                    </p>
                  </div>
                </div>

                {/* Score Badge */}
                <div className="pt-6 mt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] font-tech text-slate-400">Academic Score:</span>
                  <span className="text-lg font-bold font-tech text-cyan-300 px-3 py-1 rounded bg-[#060a12] border border-cyan-400/40 shadow-inner">
                    {edu.score}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trainings & Workshops Grid */}
        <div className="mb-20">
          <h3 className="text-xl font-display font-bold text-white mb-6 flex items-center gap-2.5">
            <Briefcase className="w-5 h-5 text-cyan-400" />
            <span>Trainings & Bootcamps</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRAININGS_AND_WORKSHOPS.map((t, idx) => (
              <div
                key={idx}
                className="rounded-2xl p-6 bg-[#090d16]/90 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300 backdrop-blur-xl group space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-tech text-xs text-cyan-400 font-semibold uppercase">
                    {t.organization}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-code bg-slate-900 text-slate-300 border border-slate-800">
                    {t.duration}
                  </span>
                </div>
                <h4 className="text-base font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {t.title}
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {t.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications and Interests */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Certifications */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xl font-display font-bold text-white flex items-center gap-2.5">
              <Award className="w-5 h-5 text-cyan-400" />
              <span>Official Certifications</span>
            </h3>

            <div className="space-y-3">
              {CERTIFICATIONS.map((cert, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#090d16]/90 border border-cyan-500/20 hover:border-cyan-400/50 transition-all flex items-start gap-4"
                >
                  <div className="p-2.5 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-semibold text-white">
                      {cert.title}
                    </h4>
                    <p className="text-xs font-tech text-cyan-400 font-medium">
                      Issuer: {cert.issuer}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1.5">
                      {cert.skillsLearned.map((s) => (
                        <span key={s} className="px-2 py-0.5 rounded text-[10px] font-code bg-slate-900 text-slate-300 border border-slate-800">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interests & Hobbies */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xl font-display font-bold text-white flex items-center gap-2.5">
              <Compass className="w-5 h-5 text-cyan-400" />
              <span>Areas of Interest & Passions</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {INTERESTS.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#090d16]/90 border border-slate-800 hover:border-cyan-500/30 transition-colors space-y-1"
                >
                  <div className="flex items-center gap-2 text-cyan-400 font-tech text-xs font-bold">
                    <BrainCircuit className="w-3.5 h-3.5" />
                    <span>{item.name}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
