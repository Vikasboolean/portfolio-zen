import React, { useEffect, useState } from 'react';
import { X, Check, Server, RefreshCw, Layers, Cpu, Play } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailDrawer: React.FC<ProjectDetailDrawerProps> = ({ project, onClose }) => {
  const [sandboxLog, setSandboxLog] = useState<string[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  if (!project) return null;

  const handleSandboxSimulate = () => {
    setIsSimulating(true);
    setSandboxLog(['Initializing isolated execution sandbox...', 'Loading mock dependencies...']);

    setTimeout(() => {
      if (project.id === 'reel-room') {
        setSandboxLog((prev) => [
          ...prev,
          'Establishing WebSocket signals with 4 peers...',
          'Measuring initial multi-client network latency drift...',
          'Client 1: 14ms drift, Client 2: 42ms drift, Client 3: 202ms drift (⚠️ HIGH)',
          'Firing delta-time synchronization clock solver...',
          'Core delta adjusted to -152ms on Client 3...',
          '✅ SYNC SECURED: Playback timeline synchronized across all peers within 8ms tolerance.',
        ]);
      } else if (project.id === 'multi-stream') {
        setSandboxLog((prev) => [
          ...prev,
          'Active viewports: 6 concurrent 1080p stream nodes.',
          'Detected heap allocation: 1.48 GB (Saturated state)',
          'Running off-screen DOM element recycling engine...',
          'Recycling: Unloaded players in Grid positions 4, 5, and 6.',
          'Downgrading background elements to audio-only codec feeds...',
          '✅ MEMORY SHRUNK: Heap allocation reduced to 384 MB (Saved 74% memory overhead).',
        ]);
      } else if (project.id === 'chat-box') {
        setSandboxLog((prev) => [
          ...prev,
          'Offline state flag: ENABLED. Queuing user operations...',
          'Local ledger operations: 3 messages queued in PouchDB.',
          'Re-establishing primary socket server connection...',
          'Connection SECURED. Emitting queue sync...',
          'Vector clocks: Client [v:5, peer:2] vs Server [v:4, peer:2].',
          'Resolving conflict log with deterministic clock vector sorting...',
          '✅ LEDGER RECONCILED: 3 messages written to master, UI updated seamlessly.',
        ]);
      }
      setIsSimulating(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" id="project-drawer-root">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-[#1B1C1C]/40 backdrop-blur-xs transition-opacity duration-300"
        id="drawer-backdrop"
      />

      {/* Drawer Body - Sharp angles, minimal borders */}
      <div 
        className="relative w-full max-w-2xl bg-[#FAF9F9] h-full shadow-2xl flex flex-col justify-between border-l border-[#1B1C1C] z-10 overflow-y-auto"
        id="drawer-container"
      >
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1B1C1C]/10 px-6 py-5 sticky top-0 bg-[#FAF9F9] z-10">
          <div className="flex flex-col">
            <span className="font-sans font-bold text-[10px] tracking-widest text-lime-deep uppercase">
              {project.category.toUpperCase()} / {project.role.toUpperCase()}
            </span>
            <span className="font-sans text-xl font-bold tracking-tight text-[#1B1C1C] mt-1">
              {project.title}
            </span>
          </div>
          <button 
            onClick={onClose}
            className="p-2 border border-[#1B1C1C]/10 hover:border-[#1B1C1C] text-[#1B1C1C] transition-all cursor-pointer"
            aria-label="Close detailed view"
            id="close-drawer-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 p-6 md:p-8 space-y-8">
          
          {/* Main Visual Image */}
          <div className="w-full h-64 md:h-80 bg-[#1B1C1C] border border-[#1B1C1C] overflow-hidden relative group">
            <img 
              src={project.imageUrl} 
              alt={project.title}
              className="w-full h-full object-cover grayscale brightness-95 group-hover:grayscale-0 group-hover:scale-102 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 bg-[#FAF9F9] px-3 py-1 text-[10px] font-mono tracking-widest text-[#1B1C1C] font-bold border border-[#1B1C1C]">
              {project.duration}
            </div>
          </div>

          {/* Description */}
          <div className="space-y-3">
            <h3 className="font-sans font-bold text-xs tracking-widest text-[#1B1C1C]/50 uppercase">
              PROJECT OVERVIEW
            </h3>
            <p className="font-sans text-md text-[#1B1C1C] leading-relaxed">
              {project.detailedDescription}
            </p>
          </div>

          {/* Tech Stack Grid */}
          <div className="space-y-3">
            <h3 className="font-sans font-bold text-xs tracking-widest text-[#1B1C1C]/50 uppercase">
              ENGINEERING TOOLKIT
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span 
                  key={tech}
                  className="px-3 py-1 bg-[#F5F5F5] border border-[#1B1C1C]/10 text-xs font-mono font-medium text-[#1B1C1C]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Challenge and Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="p-5 bg-red-500/5 border border-red-500/10 space-y-2.5">
              <span className="font-sans font-bold text-[10px] tracking-widest text-red-600 uppercase">
                THE CHALLENGE
              </span>
              <p className="text-xs text-[#1B1C1C]/80 leading-relaxed font-sans">
                {project.challenges}
              </p>
            </div>
            <div className="p-5 bg-lime/5 border border-lime-deep/15 space-y-2.5">
              <span className="font-sans font-bold text-[10px] tracking-widest text-lime-deep uppercase">
                THE RESOLUTION
              </span>
              <p className="text-xs text-[#1B1C1C]/80 leading-relaxed font-sans">
                {project.solutions}
              </p>
            </div>
          </div>

          {/* Architecture Pipeline Map - Elegant architectural node map using pure Tailwind and border grids */}
          <div className="space-y-4">
            <h3 className="font-sans font-bold text-xs tracking-widest text-[#1B1C1C]/50 uppercase flex items-center space-x-2">
              <Layers className="w-3.5 h-3.5" />
              <span>DATA PIPELINE &amp; FLOW MAP</span>
            </h3>

            <div className="border border-[#1B1C1C]/10 bg-[#F5F5F5] p-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                
                {/* Inputs Node */}
                <div className="flex flex-col space-y-2">
                  <div className="bg-[#1B1C1C] text-[#FAF9F9] px-2 py-1 text-[9px] font-mono font-bold tracking-widest text-center">
                    INPUT SEGMENTS
                  </div>
                  <div className="flex-1 bg-white border border-[#1B1C1C]/10 p-3 space-y-1.5 min-h-[90px]">
                    {project.architecture.inputs.map((inp, idx) => (
                      <div key={idx} className="flex items-start space-x-1 text-[10px] text-[#1B1C1C]/75 font-sans leading-tight">
                        <span className="text-lime-deep font-bold select-none">•</span>
                        <span>{inp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Processes Node */}
                <div className="flex flex-col space-y-2">
                  <div className="bg-lime text-ink px-2 py-1 text-[9px] font-mono font-bold tracking-widest text-center">
                    CORE COGNITION
                  </div>
                  <div className="flex-1 bg-white border border-[#1B1C1C]/10 p-3 space-y-1.5 min-h-[90px]">
                    {project.architecture.process.map((prc, idx) => (
                      <div key={idx} className="flex items-start space-x-1 text-[10px] text-[#1B1C1C]/75 font-sans leading-tight">
                        <span className="text-lime-deep font-bold select-none">→</span>
                        <span>{prc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Outputs Node */}
                <div className="flex flex-col space-y-2">
                  <div className="bg-[#1B1C1C] text-[#FAF9F9] px-2 py-1 text-[9px] font-mono font-bold tracking-widest text-center">
                    YIELDED SYSTEM
                  </div>
                  <div className="flex-1 bg-white border border-[#1B1C1C]/10 p-3 space-y-1.5 min-h-[90px]">
                    {project.architecture.outputs.map((out, idx) => (
                      <div key={idx} className="flex items-start space-x-1 text-[10px] text-[#1B1C1C]/75 font-sans leading-tight">
                        <span className="text-lime-deep font-bold select-none">✓</span>
                        <span>{out}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Interactive Sandbox Simulator */}
          <div className="space-y-4 pt-2">
            <h3 className="font-sans font-bold text-xs tracking-widest text-[#1B1C1C]/50 uppercase flex items-center space-x-2">
              <Cpu className="w-3.5 h-3.5 text-lime-deep" />
              <span>INTERACTIVE ALGORITHM SANDBOX</span>
            </h3>

            <div className="border border-[#1B1C1C] bg-[#0D0E0E] text-[#FAF9F9] p-5 font-mono text-[11px] space-y-4">
              <div className="flex items-center justify-between border-b border-[#FAF9F9]/10 pb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-lime animate-pulse" />
                  <span className="text-[#FAF9F9]/80 font-bold text-[10px]">SANDBOX://{project.id.toUpperCase()}_ENV</span>
                </div>
                <button 
                  onClick={handleSandboxSimulate}
                  disabled={isSimulating}
                  className="px-3 py-1.5 bg-lime hover:bg-lime/80 text-ink font-sans font-bold tracking-widest text-[9px] flex items-center space-x-1.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  {isSimulating ? (
                    <>
                      <RefreshCw className="w-3 h-3 animate-spin" />
                      <span>SOLVING...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-2.5 h-2.5 fill-current" />
                      <span>EXECUTE DRY-RUN</span>
                    </>
                  )}
                </button>
              </div>

              {/* Simulation logs display */}
              <div className="min-h-[110px] space-y-1.5 text-lime select-all font-mono">
                {sandboxLog.length === 0 ? (
                  <span className="text-[#FAF9F9]/40 italic">Ready for dynamic sandbox dry-run execution. Click button above to verify technical pipelines in real-time.</span>
                ) : (
                  sandboxLog.map((log, idx) => (
                    <div key={idx} className="leading-normal">
                      <span className="text-[#FAF9F9]/30 mr-1 select-none">&gt;</span>
                      <span>{log}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Footer/CTA */}
        <div className="border-t border-[#1B1C1C]/10 px-6 py-5 bg-[#F5F5F5] flex items-center justify-between">
          <span className="font-mono text-[10px] text-[#1B1C1C]/50">
            SECURE REPOSITORY READY
          </span>
          <button 
            onClick={onClose}
            className="px-5 py-2.5 bg-[#1B1C1C] hover:bg-lime text-white hover:text-ink focus-visible:bg-lime focus-visible:text-ink text-[10px] font-sans font-bold tracking-widest transition-colors duration-200 cursor-pointer"
          >
            RETURN TO DIRECTORY
          </button>
        </div>

      </div>
    </div>
  );
};
