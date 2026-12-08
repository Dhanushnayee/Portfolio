import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  Sparkles, 
  Radio, 
  Award, 
  BookOpen, 
  Cpu, 
  ShieldCheck, 
  Layers, 
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

export const MasterSelfIntroSection: React.FC = () => {
  const [activeChapter, setActiveChapter] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const chapters = [
    {
      id: 'origins',
      title: 'Chapter 01 // Identity & Foundations',
      summary: 'Computer Science Engineering student at Abdul Kalam Institute of Technological and Sciences (84.2%), driven by building production-ready web and AI systems.',
      speech: "Hello, I am Dhanush Mangali. As a Computer Science Engineering student and aspiring Python Full Stack Developer, I merge analytical rigour with hands-on software development across Python, React, and database design.",
      stats: 'B.Tech CSE • 84.2% Distinction',
      icon: <Layers className="w-5 h-5 text-cyan-400" />
    },
    {
      id: 'fullstack',
      title: 'Chapter 02 // Python Full Stack Core',
      summary: 'Hands-on engineering across Python 3, React.js, REST API endpoints, SQL relational schemas, and responsive modern frontend designs.',
      speech: "I build robust digital architectures. My toolkit includes building responsive React web interfaces, designing microservices with Python, writing optimized SQL queries, and handling secure token authentication.",
      stats: '6-Month Intensive • 10000 Coders',
      icon: <Cpu className="w-5 h-5 text-cyan-400" />
    },
    {
      id: 'healthcare-ai',
      title: 'Chapter 03 // MediQueue AI & Healthcare Triage',
      summary: 'Engineered an end-to-end hospital operations platform reducing patient delays, streamlining triage scores, and synchronizing doctor consultations.',
      speech: "In healthcare, efficiency saves lives. I engineered MediQueue AI, an intelligent queue and appointment management platform that dynamically balances patient loads and reduces administrative strain by over 45%.",
      stats: 'Healthcare Operations & Triage',
      icon: <Sparkles className="w-5 h-5 text-cyan-400" />
    },
    {
      id: 'iomt-cloud',
      title: 'Chapter 04 // Secure Cloud-Centric IoMT',
      summary: 'Connected biometric IoT telemetry pipeline with AES-256 cloud encryption, edge resilience, and real-time vital signs monitoring.',
      speech: "I also architected a cloud-centric Internet of Medical Things system. It streams biometric sensor data to the cloud securely with AES-256 encryption, enabling physicians to monitor patient telemetry in real-time.",
      stats: 'IoMT Telemetry & Cloud Security',
      icon: <ShieldCheck className="w-5 h-5 text-cyan-400" />
    },
    {
      id: 'academics',
      title: 'Chapter 05 // Academic Excellence & Growth',
      summary: 'Consistent high achiever: 100% SSC board topper, 96.4% in Intermediate MPC, and 84.2% in B.Tech CSE.',
      speech: "A relentless drive for excellence defines my career. From scoring a perfect 100% in SSC and 96.4% in Intermediate, to continuous certifications in Web Development with AI, I am ready to create immense value as a software engineer.",
      stats: 'Top 1% Academic Distinction',
      icon: <Award className="w-5 h-5 text-cyan-400" />
    }
  ];

  // Handle Speech Synthesis for chapters
  useEffect(() => {
    let utterance: SpeechSynthesisUtterance | null = null;

    if (isPlaying && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();

      if (!isMuted) {
        utterance = new SpeechSynthesisUtterance(chapters[activeChapter].speech);
        utterance.rate = 1.0;
        utterance.pitch = 1.05;

        const voices = window.speechSynthesis.getVoices();
        const englishVoice = voices.find(v => v.lang.includes('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Male')));
        if (englishVoice) {
          utterance.voice = englishVoice;
        }

        utterance.onend = () => {
          if (activeChapter < chapters.length - 1) {
            setActiveChapter(prev => prev + 1);
          } else {
            setIsPlaying(false);
          }
        };

        utterance.onerror = () => setIsPlaying(false);

        window.speechSynthesis.speak(utterance);
      } else {
        const timer = setTimeout(() => {
          if (activeChapter < chapters.length - 1) {
            setActiveChapter(prev => prev + 1);
          } else {
            setIsPlaying(false);
          }
        }, 6000);
        return () => clearTimeout(timer);
      }
    }

    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isPlaying, activeChapter, isMuted]);

  const togglePlay = () => {
    if (isPlaying) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
    }
  };

  return (
    <section id="intro" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 font-tech text-xs tracking-wider">
            <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>INTERACTIVE MASTER SELF INTRO</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white">
            Listen To My <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Master Narrative</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            An animated storytelling experience narrated through Dhanush&apos;s holographic avatar, detailing each chapter of his engineering expertise.
          </p>
        </div>

        {/* Master Showcase Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Holographic Speaking Portrait */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-sm rounded-3xl p-1 bg-gradient-to-b from-cyan-400/40 via-blue-600/20 to-transparent shadow-[0_0_50px_rgba(0,240,255,0.2)]">
              <div className="relative rounded-3xl bg-[#090d16] border border-cyan-500/30 p-6 overflow-hidden backdrop-blur-xl space-y-5">
                
                {/* HUD Header */}
                <div className="flex items-center justify-between text-xs font-tech text-cyan-400 pb-2 border-b border-cyan-500/20">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    <span>AVATAR AUDIO_TRANSMITTER</span>
                  </div>
                  <span className="font-code text-[11px] text-slate-400">
                    STAGE {activeChapter + 1}/05
                  </span>
                </div>

                {/* Avatar Image with Holographic Aura */}
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 mx-auto rounded-2xl overflow-hidden border-2 border-cyan-400/60 shadow-[0_0_30px_rgba(0,240,255,0.3)]">
                  <img
                    src={PERSONAL_INFO.avatar}
                    alt="Dhanush Mangali"
                    className={`w-full h-full object-cover object-center transition-all duration-500 ${
                      isPlaying ? 'scale-105 filter brightness-110' : ''
                    }`}
                  />
                  {/* Scanline sweep */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/15 to-transparent animate-scanline pointer-events-none" />

                  {/* Radiating voice rings when playing */}
                  {isPlaying && (
                    <div className="absolute inset-0 border-2 border-cyan-300 rounded-2xl animate-ping opacity-50 pointer-events-none" />
                  )}
                </div>

                {/* Animated Audio Equalizer Bars */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-tech text-slate-400">
                    <span>SPEECH FREQUENCY MATRIX</span>
                    <span className="text-cyan-400 font-code">{isPlaying ? 'LIVE STREAM' : 'PAUSED'}</span>
                  </div>
                  <div className="flex items-center justify-center gap-1.5 h-9 px-3 bg-[#060a12] rounded-xl border border-cyan-500/20">
                    {Array.from({ length: 24 }).map((_, idx) => (
                      <div
                        key={idx}
                        className={`w-1 rounded-full transition-all duration-100 ${
                          isPlaying ? 'bg-gradient-to-t from-cyan-500 to-sky-300' : 'bg-slate-700'
                        }`}
                        style={{
                          height: isPlaying ? `${Math.sin(idx * 0.7 + activeChapter) * 12 + 16}px` : '4px'
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Player Controls */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={togglePlay}
                    data-cursor-label={isPlaying ? "PAUSE" : "PLAY"}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-xs font-tech tracking-wider shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:scale-105 active:scale-95 transition-all"
                  >
                    {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                    <span>{isPlaying ? 'PAUSE SPEECH' : 'PLAY CHAPTER INTRO'}</span>
                  </button>

                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className={`p-2 rounded-xl border text-xs transition-colors ${
                      isMuted ? 'bg-rose-950/40 border-rose-500 text-rose-300' : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-cyan-300'
                    }`}
                    title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
                  </button>
                </div>

              </div>
            </div>
          </div>

          {/* Right Column: Interactive Story Chapters */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Active Chapter Transcript Bubble */}
            <div className="p-6 rounded-2xl bg-[#090d16]/95 border border-cyan-400/40 shadow-[0_0_30px_rgba(0,240,255,0.15)] backdrop-blur-xl space-y-3">
              <div className="flex items-center justify-between text-xs font-tech text-cyan-400 pb-2 border-b border-cyan-500/20">
                <div className="flex items-center gap-2">
                  {chapters[activeChapter].icon}
                  <span className="font-bold tracking-wider">{chapters[activeChapter].title}</span>
                </div>
                <span className="px-2 py-0.5 rounded bg-cyan-950/80 border border-cyan-500/30 text-[10px]">
                  {chapters[activeChapter].stats}
                </span>
              </div>

              <div className="font-mono text-sm sm:text-base leading-relaxed text-slate-100 italic bg-[#05080f] p-4 rounded-xl border border-slate-800">
                &ldquo;{chapters[activeChapter].speech}&rdquo;
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">
                {chapters[activeChapter].summary}
              </p>
            </div>

            {/* Chapter Selection Buttons */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-tech text-slate-400 uppercase tracking-wider block">
                NAVIGATE CHAPTERS:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {chapters.map((ch, idx) => (
                  <button
                    key={ch.id}
                    onClick={() => {
                      setActiveChapter(idx);
                      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                        window.speechSynthesis.cancel();
                      }
                      setIsPlaying(true);
                    }}
                    data-cursor-label="CHAPTER"
                    className={`p-3 rounded-xl text-left font-tech transition-all border flex items-center justify-between ${
                      activeChapter === idx
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-[0_0_20px_rgba(0,240,255,0.2)]'
                        : 'bg-[#090d16]/80 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-xs font-mono text-cyan-400">
                        {idx + 1}
                      </div>
                      <span className="text-xs font-bold truncate max-w-[170px]">{ch.title.split('//')[1]}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400" />
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
