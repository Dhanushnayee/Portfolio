import React, { useState, useEffect } from 'react';
import { Project } from '../types/portfolio';
import { 
  X, 
  ExternalLink, 
  Github, 
  Cpu, 
  Database, 
  Server, 
  ShieldCheck, 
  Network, 
  CheckCircle2, 
  Activity, 
  Layers, 
  Play, 
  Terminal as TerminalIcon 
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'features' | 'simulation'>('overview');
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [simLogs, setSimLogs] = useState<string[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Real-time interactive simulation runner
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (simulationRunning && project) {
      if (project.id === 'mediqueue-ai') {
        const events = [
          '[INFO] Initializing MediQueue AI Triage Engine v2.4...',
          '[PATIENT_ARRIVED] Token MQ-108 generated for Cardiology clinic',
          '[ALGO_TRIAGE] Calculating priority score: Emergency Index 2/5 (Mild)',
          '[ESTIMATE] Doctor Dr. Chen available in 14.2 mins. Notification dispatched via SMS',
          '[DOCTOR_ACTION] Consultation completed for MQ-102. Advancing next in queue',
          '[QUEUE_UPDATE] Average facility wait-time reduced to 16.5m (target <20m)',
          '[SUCCESS] Queue balanced across 4 active consultation bays.'
        ];
        let idx = 0;
        setSimLogs([events[0]]);
        interval = setInterval(() => {
          idx++;
          if (idx < events.length) {
            setSimLogs((prev) => [...prev, events[idx]]);
          } else {
            setSimulationRunning(false);
          }
        }, 800);
      } else if (project.id === 'iomt-smart-healthcare') {
        const events = [
          '[INIT] Handshaking IoMT Gateway Node #08 (BLE 5.2 / MQTT)...',
          '[SENSOR_FEED] HeartRate: 74 BPM | SpO2: 99% | Temp: 36.6°C',
          '[CRYPTO] Encrypting telemetry payload with AES-256 CBC...',
          '[CLOUD_GATEWAY] Transmitted 128 bytes to cloud ingestion broker via TLS 1.3',
          '[ANOMALY_CHECK] Vital thresholds nominal. No tachycardia detected',
          '[CLINICIAN_PORTAL] Live dashboard synced for Patient #4492',
          '[PERSISTENCE] Relational record appended to PostgreSQL time-series store.'
        ];
        let idx = 0;
        setSimLogs([events[0]]);
        interval = setInterval(() => {
          idx++;
          if (idx < events.length) {
            setSimLogs((prev) => [...prev, events[idx]]);
          } else {
            setSimulationRunning(false);
          }
        }, 800);
      } else {
        const events = [
          '[BOOT] Initializing Python FastAPI microservices container...',
          '[DATABASE] Connecting to PostgreSQL pool: 10 connections established',
          '[ROUTER] Registering REST endpoints: /api/v1/auth, /api/v1/telemetry',
          '[BENCHMARK] Executing CRUD stress test: 2,500 req/sec @ 18ms latency',
          '[STATUS 200 OK] All health checks passed with zero memory leaks.'
        ];
        let idx = 0;
        setSimLogs([events[0]]);
        interval = setInterval(() => {
          idx++;
          if (idx < events.length) {
            setSimLogs((prev) => [...prev, events[idx]]);
          } else {
            setSimulationRunning(false);
          }
        }, 800);
      }
    }
    return () => clearInterval(interval);
  }, [simulationRunning, project]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-xl transition-opacity animate-in fade-in duration-200"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-[#090d16] border border-cyan-400/40 shadow-[0_0_60px_rgba(0,240,255,0.25)] z-10 overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-cyan-500/20 bg-[#070b13]/80">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
            <div>
              <span className="text-[11px] font-tech text-cyan-400 uppercase tracking-widest">
                SYSTEM SPECIFICATION // {project.category}
              </span>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-white">
                {project.title}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            data-cursor-label="CLOSE"
            className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 transition-colors"
            title="Close modal (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 py-2.5 border-b border-slate-800 bg-[#060a11] text-xs font-tech overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview & Metrics' },
            { id: 'architecture', label: 'System Architecture' },
            { id: 'features', label: 'Resume Key Features' },
            { id: 'simulation', label: 'Interactive Live Simulation' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/50 shadow-[0_0_12px_rgba(0,240,255,0.2)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-200">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Image banner */}
              <div className="relative h-56 sm:h-64 rounded-xl overflow-hidden border border-cyan-500/30">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="px-3 py-1 rounded bg-[#070b13]/90 backdrop-blur-md border border-cyan-400/40 text-xs font-tech text-cyan-300">
                    {project.tagline}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-3">
                <h4 className="text-sm font-tech text-cyan-400 uppercase tracking-wider">
                  PROJECT OVERVIEW
                </h4>
                <p className="text-base leading-relaxed text-slate-300">
                  {project.longDescription}
                </p>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {project.metrics.map((m, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-[#0b101c] border border-cyan-500/20 text-center font-tech">
                    <div className="text-[11px] text-slate-400 uppercase tracking-wide">{m.label}</div>
                    <div className="text-xl sm:text-2xl font-bold text-cyan-300 pt-1">{m.value}</div>
                  </div>
                ))}
              </div>

              {/* Key Highlights */}
              <div className="space-y-2 pt-2">
                <h4 className="text-sm font-tech text-cyan-400 uppercase tracking-wider">
                  ENGINEERING HIGHLIGHTS
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {project.highlights.map((h, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-[#070b13] border border-slate-800 text-xs text-slate-300 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ARCHITECTURE */}
          {activeTab === 'architecture' && (
            <div className="space-y-6">
              <p className="text-sm text-slate-300">
                End-to-end breakdown of how <span className="text-cyan-300 font-semibold">{project.title}</span> integrates frontend clients, backend microservices, database schemas, and cryptographic communication protocols.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#0b101c] border border-cyan-500/20 space-y-2">
                  <div className="flex items-center gap-2 text-cyan-400 font-tech text-xs uppercase">
                    <Layers className="w-4 h-4" />
                    <span>FRONTEND ARCHITECTURE</span>
                  </div>
                  <p className="text-sm text-slate-200 font-medium">{project.architecture.frontend}</p>
                </div>

                <div className="p-4 rounded-xl bg-[#0b101c] border border-cyan-500/20 space-y-2">
                  <div className="flex items-center gap-2 text-cyan-400 font-tech text-xs uppercase">
                    <Server className="w-4 h-4" />
                    <span>BACKEND APPLICATION CORE</span>
                  </div>
                  <p className="text-sm text-slate-200 font-medium">{project.architecture.backend}</p>
                </div>

                <div className="p-4 rounded-xl bg-[#0b101c] border border-cyan-500/20 space-y-2">
                  <div className="flex items-center gap-2 text-cyan-400 font-tech text-xs uppercase">
                    <Database className="w-4 h-4" />
                    <span>DATABASE & SCHEMA MODELING</span>
                  </div>
                  <p className="text-sm text-slate-200 font-medium">{project.architecture.database}</p>
                </div>

                <div className="p-4 rounded-xl bg-[#0b101c] border border-cyan-500/20 space-y-2">
                  <div className="flex items-center gap-2 text-cyan-400 font-tech text-xs uppercase">
                    <ShieldCheck className="w-4 h-4" />
                    <span>SECURITY & PRIVACY ENFORCEMENT</span>
                  </div>
                  <p className="text-sm text-slate-200 font-medium">{project.architecture.security}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#070b13] border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-cyan-400 font-tech text-xs uppercase">
                  <Network className="w-4 h-4" />
                  <span>COMMUNICATION PROTOCOLS & DATA EXCHANGE</span>
                </div>
                <p className="text-sm text-slate-300">{project.architecture.protocols}</p>
              </div>
            </div>
          )}

          {/* TAB 3: FEATURES FROM RESUME */}
          {activeTab === 'features' && (
            <div className="space-y-4">
              <h4 className="text-sm font-tech text-cyan-400 uppercase tracking-wider">
                DETAILED IMPLEMENTATION TASKS (FROM RESUME)
              </h4>
              <div className="space-y-3">
                {project.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#0b101c] border border-cyan-500/20 flex items-start gap-3 hover:border-cyan-400/50 transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-cyan-950 flex items-center justify-center shrink-0 border border-cyan-500/40 text-cyan-400 text-xs font-tech font-bold">
                      {idx + 1}
                    </div>
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                      {feat}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: INTERACTIVE SIMULATION */}
          {activeTab === 'simulation' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-tech text-cyan-400 uppercase tracking-wider">
                    REAL-TIME SERVICE TELEMETRY SIMULATOR
                  </h4>
                  <p className="text-xs text-slate-400">
                    Execute simulated live API packets, queue transitions, and data pipelines.
                  </p>
                </div>
                <button
                  onClick={() => setSimulationRunning(true)}
                  disabled={simulationRunning}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs font-tech tracking-wider disabled:opacity-50 transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)]"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{simulationRunning ? 'RUNNING PACKETS...' : 'EXECUTE SIMULATION'}</span>
                </button>
              </div>

              {/* Terminal Console View */}
              <div className="p-4 rounded-xl bg-[#04070c] border border-cyan-500/30 font-code text-xs text-slate-300 min-h-[220px] max-h-[300px] overflow-y-auto space-y-1.5 shadow-inner">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[10px] text-cyan-400">
                  <span>TERMINAL: telemetry_sandbox_session</span>
                  <span className="flex items-center gap-1 text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    ONLINE
                  </span>
                </div>
                {simLogs.length === 0 ? (
                  <p className="text-slate-500 italic">
                    Click &ldquo;EXECUTE SIMULATION&rdquo; to start streaming real-time event logs...
                  </p>
                ) : (
                  simLogs.map((log, idx) => (
                    <div key={idx} className="flex items-start gap-2 animate-in fade-in">
                      <span className="text-cyan-400 select-none">❯</span>
                      <span className={log.includes('SUCCESS') || log.includes('NOMINAL') ? 'text-emerald-300' : 'text-slate-300'}>
                        {log}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer with Redirection Links */}
        <div className="px-6 py-4 border-t border-cyan-500/20 bg-[#070b13]/90 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="px-2 py-0.5 rounded text-[10px] font-code bg-slate-900 text-cyan-300 border border-slate-800">
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-label="REDIRECT"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 border border-cyan-400/40 text-xs font-tech font-semibold transition-all shadow-[0_0_15px_rgba(0,240,255,0.2)]"
            >
              <Github className="w-4 h-4" />
              <span>VIEW REPO ON GITHUB</span>
              <ExternalLink className="w-3.5 h-3.5 text-cyan-400 ml-0.5" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
