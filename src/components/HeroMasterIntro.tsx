import React, { useState, useEffect, useRef } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  RotateCcw, 
  FileText, 
  ArrowRight, 
  Sparkles, 
  Terminal as TerminalIcon, 
  ShieldCheck, 
  ExternalLink,
  Code2,
  Radio,
  Cpu
} from 'lucide-react';

interface HeroMasterIntroProps {
  onOpenResumeModal: () => void;
}

export const HeroMasterIntro: React.FC<HeroMasterIntroProps> = ({ onOpenResumeModal }) => {
  const [isPlayingSpeech, setIsPlayingSpeech] = useState(false);
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [typedText, setTypedText] = useState('');
  const cardRef = useRef<HTMLDivElement>(null);

  // Sentences from resume intro
  const sentences = PERSONAL_INFO.masterSpeechTranscript;

  // Handle Speech Synthesis
  useEffect(() => {
    let utterance: SpeechSynthesisUtterance | null = null;

    if (isPlayingSpeech && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();

      if (!isMuted) {
        const fullText = sentences[currentSentenceIndex];
        utterance = new SpeechSynthesisUtterance(fullText);
        utterance.rate = 1.0;
        utterance.pitch = 1.05;

        // Try to pick a pleasant English voice
        const voices = window.speechSynthesis.getVoices();
        const englishVoice = voices.find(v => v.lang.includes('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Male')));
        if (englishVoice) {
          utterance.voice = englishVoice;
        }

        utterance.onend = () => {
          if (currentSentenceIndex < sentences.length - 1) {
            setCurrentSentenceIndex(prev => prev + 1);
          } else {
            setIsPlayingSpeech(false);
            setCurrentSentenceIndex(0);
          }
        };

        utterance.onerror = () => {
          setIsPlayingSpeech(false);
        };

        window.speechSynthesis.speak(utterance);
      } else {
        // If muted, advance sentences automatically after delay
        const timer = setTimeout(() => {
          if (currentSentenceIndex < sentences.length - 1) {
            setCurrentSentenceIndex(prev => prev + 1);
          } else {
            setIsPlayingSpeech(false);
            setCurrentSentenceIndex(0);
          }
        }, 4500);
        return () => clearTimeout(timer);
      }
    }

    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isPlayingSpeech, currentSentenceIndex, isMuted]);

  // Typewriter effect for speech transcript
  useEffect(() => {
    if (!isPlayingSpeech) {
      setTypedText(sentences[0]);
      return;
    }

    const targetSentence = sentences[currentSentenceIndex];
    let i = 0;
    setTypedText('');

    const interval = setInterval(() => {
      if (i <= targetSentence.length) {
        setTypedText(targetSentence.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 28);

    return () => clearInterval(interval);
  }, [isPlayingSpeech, currentSentenceIndex]);

  const handleTogglePlay = () => {
    if (isPlayingSpeech) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlayingSpeech(false);
    } else {
      setIsPlayingSpeech(true);
    }
  };

  const handleReset = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setCurrentSentenceIndex(0);
    setIsPlayingSpeech(false);
    setTypedText(sentences[0]);
  };

  // 3D Card Perspective Tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setTilt({
      x: -(y / (rect.height / 2)) * 14,
      y: (x / (rect.width / 2)) * 14
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Developer Intro & Identity */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Status Chip */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 font-tech text-xs tracking-wider backdrop-blur-md shadow-[0_0_15px_rgba(0,240,255,0.15)]">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span className="font-semibold text-cyan-200">SYSTEM STATUS:</span>
              <span className="text-slate-300">OPEN FOR FULL STACK & SOFTWARE ROLES</span>
            </div>

            {/* Main Name & Title */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-display font-extrabold tracking-tight text-white uppercase leading-[1.05]">
                Dhanush <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 neon-text-glow">Mangali</span>
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-lg sm:text-2xl font-tech text-cyan-400 font-bold tracking-wide">
                <span>PYTHON FULL STACK DEVELOPER</span>
                <span className="text-slate-600">•</span>
                <span className="text-slate-300 font-medium text-base sm:text-xl">AI & IoMT ARCHITECT</span>
              </div>
            </div>

            {/* Bio summary from resume */}
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              Computer Science Engineering student at <span className="text-cyan-300 font-medium">Abdul Kalam Institute of Technological and Sciences (84.2%)</span>. 
              Engineering resilient end-to-end architectures, intelligent healthcare triage platforms like <span className="text-cyan-300 font-medium">MediQueue AI</span>, 
              and encrypted cloud-centric <span className="text-cyan-300 font-medium">IoMT telemetry solutions</span>.
            </p>

            {/* Key Skill Highlights Pills */}
            <div className="flex flex-wrap gap-2 pt-1 font-code text-xs">
              {['Python 3.12', 'React.js', 'REST APIs', 'SQL / DBMS', 'AI Integration', 'IoMT Telemetry'].map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-md bg-[#0e1626]/80 text-cyan-300 border border-cyan-500/20 backdrop-blur-sm"
                >
                  #{skill}
                </span>
              ))}
            </div>

            {/* Direct Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#projects"
                data-cursor-label="PROJECTS"
                className="group flex items-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-sm tracking-wide shadow-[0_0_30px_rgba(0,240,255,0.4)] hover:shadow-[0_0_40px_rgba(0,240,255,0.7)] hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span>EXPLORE PROJECTS</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenResumeModal}
                data-cursor-label="RESUME"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/80 text-cyan-300 font-semibold text-sm border border-cyan-400/40 hover:border-cyan-300 hover:bg-cyan-950/30 hover:shadow-[0_0_20px_rgba(0,240,255,0.25)] transition-all"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>INTERACTIVE RESUME</span>
              </button>

              <button
                onClick={handleTogglePlay}
                data-cursor-label={isPlayingSpeech ? "PAUSE" : "LISTEN"}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-tech font-semibold transition-all border ${
                  isPlayingSpeech
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.3)]'
                    : 'bg-[#101726]/80 text-slate-300 border-slate-700 hover:border-cyan-500/40 hover:text-cyan-300'
                }`}
              >
                {isPlayingSpeech ? <Pause className="w-4 h-4 text-cyan-400 animate-pulse" /> : <Play className="w-4 h-4 text-cyan-400" />}
                <span>{isPlayingSpeech ? 'PAUSE MASTER INTRO' : 'PLAY MASTER INTRO'}</span>
              </button>
            </div>

            {/* Live Terminal Telemetry Box */}
            <div className="mt-4 p-3.5 rounded-xl bg-[#090d16]/90 border border-cyan-500/20 font-code text-xs text-slate-400 shadow-xl backdrop-blur-md">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-[11px] text-cyan-400 font-tech">
                <div className="flex items-center gap-2">
                  <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
                  <span>DEV_ENVIRONMENT_DIAGNOSTICS</span>
                </div>
                <span className="text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  LIVE READY
                </span>
              </div>
              <div className="pt-2 space-y-1 text-[11px] font-mono">
                <p className="text-slate-300">
                  <span className="text-cyan-400">❯ developer:</span> Dhanush Mangali (Python Full Stack Developer)
                </p>
                <p className="text-slate-400">
                  <span className="text-cyan-400">❯ education:</span> B.Tech CSE (84.2%) • Inter MPC (96.4%) • SSC (100%)
                </p>
                <p className="text-slate-400">
                  <span className="text-cyan-400">❯ focus:</span> Scalable APIs, Real-time Triage AI, IoMT Telemetry, Full Stack React/Python
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: 3D Hologram Avatar with Animated Self-Intro */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative w-full max-w-sm sm:max-w-md perspective-1000 transition-transform duration-200"
              style={{
                perspective: '1000px',
              }}
            >
              {/* Outer 3D Gyroscope Card */}
              <div
                className="relative rounded-2xl p-1 bg-gradient-to-b from-cyan-500/40 via-blue-500/10 to-transparent transition-transform duration-150 ease-out shadow-[0_0_50px_rgba(0,240,255,0.2)]"
                style={{
                  transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Hologram Card Interior */}
                <div className="relative rounded-2xl bg-[#090d16]/95 border border-cyan-500/30 overflow-hidden backdrop-blur-xl p-5 space-y-4">
                  
                  {/* Top HUD Bar */}
                  <div className="flex items-center justify-between text-xs font-tech text-cyan-400 pb-2 border-b border-cyan-500/20">
                    <div className="flex items-center gap-1.5">
                      <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                      <span className="tracking-wider">MASTER HOLOGRAM V2.4</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-cyan-950/70 border border-cyan-500/30 text-[10px]">
                      {isPlayingSpeech ? 'TRANSMITTING' : 'IDLE'}
                    </span>
                  </div>

                  {/* Avatar Photo Frame with Holographic Scanlines & Audio Wave Halo */}
                  <div className="relative group mx-auto w-64 h-64 sm:w-72 sm:h-72 rounded-2xl overflow-hidden border-2 border-cyan-400/50 shadow-[0_0_30px_rgba(0,240,255,0.25)]">
                    
                    {/* Dhanush's Real Avatar Image */}
                    <img
                      src={PERSONAL_INFO.avatar}
                      alt="Dhanush Mangali - Python Full Stack Developer"
                      className={`w-full h-full object-cover object-center transition-transform duration-500 ${
                        isPlayingSpeech ? 'scale-105 filter brightness-105' : 'group-hover:scale-105'
                      }`}
                    />

                    {/* Scanline shader sweep overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/10 to-transparent animate-scanline pointer-events-none" />

                    {/* Tech Corner Crosshairs */}
                    <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-cyan-400" />
                    <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-cyan-400" />
                    <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-cyan-400" />
                    <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-cyan-400" />

                    {/* Speech Pulse Radiance when speaking */}
                    {isPlayingSpeech && (
                      <div className="absolute inset-0 border-2 border-cyan-300 rounded-2xl animate-ping pointer-events-none opacity-40" />
                    )}

                    {/* Quick Play Overlay Button */}
                    <button
                      onClick={handleTogglePlay}
                      data-cursor-label={isPlayingSpeech ? "PAUSE" : "SPEAK"}
                      className="absolute bottom-3 right-3 p-2.5 rounded-full bg-[#080d17]/85 backdrop-blur-md border border-cyan-400 text-cyan-300 shadow-lg hover:scale-110 active:scale-95 transition-all"
                      title={isPlayingSpeech ? "Pause Intro" : "Play Self Intro"}
                    >
                      {isPlayingSpeech ? (
                        <Pause className="w-5 h-5 text-cyan-300" />
                      ) : (
                        <Play className="w-5 h-5 text-cyan-300 ml-0.5" />
                      )}
                    </button>
                  </div>

                  {/* Real-Time Audio Wave Visualizer Bars */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-tech text-slate-400">
                      <span>VOICE SPEECH SYNTHESIS</span>
                      <span className="text-cyan-400">
                        {isPlayingSpeech ? `STAGE ${currentSentenceIndex + 1}/${sentences.length}` : 'READY TO PLAY'}
                      </span>
                    </div>

                    <div className="flex items-center justify-center gap-1 h-8 px-2 py-1 bg-[#060a12] rounded-lg border border-cyan-500/20 overflow-hidden">
                      {Array.from({ length: 28 }).map((_, idx) => {
                        const randomHeight = isPlayingSpeech
                          ? Math.sin(idx * 0.5 + currentSentenceIndex) * 12 + 16
                          : 4;
                        return (
                          <div
                            key={idx}
                            className={`w-1 rounded-full transition-all duration-100 ${
                              isPlayingSpeech ? 'bg-gradient-to-t from-cyan-500 to-sky-300' : 'bg-slate-700'
                            }`}
                            style={{
                              height: `${randomHeight}px`,
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Dynamic Speech Karaoke Subtitle / Transcript Box */}
                  <div className="p-3 rounded-xl bg-[#060a12]/90 border border-cyan-500/30 text-xs font-mono text-cyan-300 min-h-[74px] flex flex-col justify-center shadow-inner">
                    <div className="flex items-center gap-1.5 text-[10px] text-cyan-400/80 mb-1 font-tech uppercase">
                      <Cpu className="w-3 h-3 text-cyan-400" />
                      <span>MASTER INTRO SPEECH:</span>
                    </div>
                    <p className="leading-snug text-slate-200">
                      &ldquo;{typedText}&rdquo;
                      {isPlayingSpeech && <span className="inline-block w-1.5 h-3.5 bg-cyan-400 animate-pulse ml-1 align-middle" />}
                    </p>
                  </div>

                  {/* Speech Controls Bar */}
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleTogglePlay}
                        className="px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-300 font-tech text-xs border border-cyan-400/40 hover:bg-cyan-500/30 transition-colors flex items-center gap-1.5"
                      >
                        {isPlayingSpeech ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                        <span>{isPlayingSpeech ? 'Pause' : 'Play Intro'}</span>
                      </button>

                      <button
                        onClick={handleReset}
                        className="p-1.5 rounded-lg bg-slate-800/60 text-slate-300 hover:text-cyan-300 border border-slate-700 text-xs transition-colors"
                        title="Restart Intro"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className={`p-1.5 rounded-lg text-xs border transition-colors flex items-center gap-1 font-tech ${
                        isMuted
                          ? 'bg-rose-950/40 border-rose-500/40 text-rose-300'
                          : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:text-cyan-300'
                      }`}
                      title={isMuted ? 'Unmute Audio Voice' : 'Mute Voice Audio'}
                    >
                      {isMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-cyan-400" />}
                      <span className="text-[10px]">{isMuted ? 'Muted' : 'Audio On'}</span>
                    </button>
                  </div>

                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
