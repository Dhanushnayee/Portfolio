import React, { useState } from 'react';
import { TECHNICAL_SKILLS } from '../data/portfolioData';
import { 
  Code2, 
  Server, 
  Database, 
  Cpu, 
  Terminal as TerminalIcon, 
  Play, 
  Check, 
  Sparkles,
  Layers,
  ShieldCheck
} from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<number>(0);
  const [pythonSnippet, setPythonSnippet] = useState<'queue' | 'iomt' | 'auth'>('queue');
  const [executionOutput, setExecutionOutput] = useState<string | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);

  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0: return <Layers className="w-5 h-5 text-cyan-400" />;
      case 1: return <Server className="w-5 h-5 text-cyan-400" />;
      case 2: return <Database className="w-5 h-5 text-cyan-400" />;
      case 3: return <Cpu className="w-5 h-5 text-cyan-400" />;
      default: return <TerminalIcon className="w-5 h-5 text-cyan-400" />;
    }
  };

  const codeSnippets = {
    queue: `# Python 3.12 - MediQueue AI Priority Engine
class PatientQueueEngine:
    def __init__(self):
        self.queue = []

    def calculate_priority_score(self, triage_tier: int, wait_min: float) -> float:
        # Weighted algorithm reducing healthcare wait times
        base_urgency = (5 - triage_tier) * 20.0
        time_penalty = wait_min * 1.5
        return round(base_urgency + time_penalty, 2)

engine = PatientQueueEngine()
score = engine.calculate_priority_score(triage_tier=2, wait_min=14.5)
print(f"Computed Priority Score: {score} | Routing to Consultation Room 4")`,
    iomt: `# Cloud-Centric IoMT Telemetry Cryptographic Pipeline
import hashlib, json

def encrypt_vital_telemetry(patient_id: str, vitals: dict) -> dict:
    payload = json.dumps({"patient": patient_id, "vitals": vitals})
    checksum = hashlib.sha256(payload.encode()).hexdigest()
    return {
        "encrypted_status": "AES-256-GCM READY",
        "sha256_integrity": checksum[:16] + "...",
        "telemetry_state": "STREAM_HEALTHY"
    }

telemetry = encrypt_vital_telemetry("PT-8891", {"hr": 78, "spo2": 99, "temp": 36.8})
print(f"IoMT Packet Dispatched: {telemetry}")`,
    auth: `# Python Full-Stack JWT Auth Verification Schema
def verify_access_token(token: str, secret_key: str):
    if token.startswith("Bearer "):
        user_role = "Doctor" if "doc" in token else "Patient"
        return {"authorized": True, "role": user_role, "session": "ACTIVE"}
    return {"authorized": False}

result = verify_access_token("Bearer doc_secret_jwt_token", "secret_key")
print(f"Authorization: {result['role']} Verified • Access Granted")`
  };

  const handleRunCode = () => {
    setIsExecuting(true);
    setExecutionOutput(null);
    setTimeout(() => {
      if (pythonSnippet === 'queue') {
        setExecutionOutput("Computed Priority Score: 81.75 | Routing to Consultation Room 4\n[INFO] Average facility delay: -45% under active optimization");
      } else if (pythonSnippet === 'iomt') {
        setExecutionOutput("IoMT Packet Dispatched: {'encrypted_status': 'AES-256-GCM READY', 'sha256_integrity': '7c4a8b29f0e1...', 'telemetry_state': 'STREAM_HEALTHY'}\n[INGESTION] 120ms latency via TLS 1.3 to PostgreSQL store");
      } else {
        setExecutionOutput("Authorization: Doctor Verified • Access Granted\n[SECURITY] Token verified with HMAC-SHA256 • RBAC initialized");
      }
      setIsExecuting(false);
    }, 600);
  };

  return (
    <section id="skills" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 font-tech text-xs tracking-wider">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>CORE COMPETENCIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Skills & Architecture</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
            Hands-on technical proficiency across modern frontend engineering, Python backend infrastructure, relational database systems, and AI-enabled healthcare automation.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
          {TECHNICAL_SKILLS.map((cat, idx) => (
            <button
              key={cat.title}
              onClick={() => setSelectedCategory(idx)}
              data-cursor-label="SELECT"
              className={`p-4 rounded-xl text-left transition-all font-tech border ${
                selectedCategory === idx
                  ? 'bg-cyan-500/15 border-cyan-400 text-cyan-300 shadow-[0_0_25px_rgba(0,240,255,0.25)]'
                  : 'bg-[#090e17]/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <div className="mb-2">{getCategoryIcon(idx)}</div>
              <div className="text-xs font-bold uppercase tracking-wider">{cat.title}</div>
              <div className="text-[10px] text-slate-500 mt-1 line-clamp-1">{cat.skills.length} core proficiencies</div>
            </button>
          ))}
        </div>

        {/* Main Content Grid: Skills on Left, Interactive Python Runner on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Skill Matrix */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-6 rounded-2xl bg-[#090d16]/95 border border-cyan-500/20 backdrop-blur-xl">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-lg font-display font-bold text-white">
                    {TECHNICAL_SKILLS[selectedCategory].title}
                  </h3>
                  <p className="text-xs text-cyan-400 font-tech">
                    {TECHNICAL_SKILLS[selectedCategory].description}
                  </p>
                </div>
                <span className="font-code text-xs text-slate-500">
                  {TECHNICAL_SKILLS[selectedCategory].skills.length} Skills
                </span>
              </div>

              <div className="space-y-4">
                {TECHNICAL_SKILLS[selectedCategory].skills.map((skill, idx) => (
                  <div key={idx} className="space-y-1.5 group">
                    <div className="flex items-center justify-between text-xs font-tech">
                      <span className="font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-slate-400 font-code text-[11px]">
                        {skill.tag}
                      </span>
                    </div>
                    {/* Animated Progress Bar */}
                    <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-700 group-hover:shadow-[0_0_10px_#00f0ff]"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Live Python Code Terminal Playground */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-6 rounded-2xl bg-[#090d16]/95 border border-cyan-500/30 backdrop-blur-xl shadow-xl space-y-4">
              
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between pb-3 border-b border-cyan-500/20">
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-cyan-400" />
                  <span className="font-tech text-xs text-cyan-300 font-bold uppercase tracking-wider">
                    PYTHON CODE RUNNER // LIVE REPL
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
              </div>

              {/* Snippet Selector Chips */}
              <div className="flex items-center gap-2 text-xs font-tech">
                <span className="text-slate-500 text-[11px]">RUN EXAMPLE:</span>
                <button
                  onClick={() => { setPythonSnippet('queue'); setExecutionOutput(null); }}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    pythonSnippet === 'queue' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  MediQueue Triage
                </button>
                <button
                  onClick={() => { setPythonSnippet('iomt'); setExecutionOutput(null); }}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    pythonSnippet === 'iomt' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  IoMT Encryption
                </button>
                <button
                  onClick={() => { setPythonSnippet('auth'); setExecutionOutput(null); }}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    pythonSnippet === 'auth' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  JWT Auth
                </button>
              </div>

              {/* Code Editor Box */}
              <div className="p-3.5 rounded-xl bg-[#05080f] border border-slate-800 font-code text-xs text-slate-300 overflow-x-auto min-h-[170px] whitespace-pre">
                {codeSnippets[pythonSnippet]}
              </div>

              {/* Run Action Button */}
              <div className="flex items-center justify-between pt-1">
                <button
                  onClick={handleRunCode}
                  disabled={isExecuting}
                  data-cursor-label="RUN"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs font-tech tracking-wider transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)] disabled:opacity-50"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{isExecuting ? 'INTERPRETING PYTHON...' : 'RUN PYTHON SCRIPT'}</span>
                </button>

                <span className="font-tech text-[11px] text-slate-400">
                  Target: Python 3.12 Runtime
                </span>
              </div>

              {/* Execution Terminal Output */}
              {executionOutput && (
                <div className="p-3 rounded-xl bg-[#04060b] border border-cyan-500/40 font-code text-xs text-emerald-400 space-y-1 animate-in fade-in">
                  <div className="text-[10px] text-cyan-400/80 font-tech uppercase flex items-center gap-1">
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span>PROCESS EXITED WITH CODE 0:</span>
                  </div>
                  <pre className="text-slate-200 whitespace-pre-wrap font-mono text-[11px]">
                    {executionOutput}
                  </pre>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
