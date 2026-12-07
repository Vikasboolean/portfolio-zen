import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Send, HelpCircle, CornerDownLeft } from 'lucide-react';
import { TerminalLog } from '../types';

export const TerminalPlayground: React.FC = () => {
  const [history, setHistory] = useState<TerminalLog[]>([
    {
      id: 'init-1',
      command: '',
      output: 'MISHRAOS v2.4.0 (x86_64-pc-linux-gnu)',
      type: 'output',
    },
    {
      id: 'init-2',
      command: '',
      output: 'Welcome to Vikas Mishra\'s interactive system shell. Ready for connections.',
      type: 'output',
    },
    {
      id: 'init-3',
      command: '',
      output: 'Type "help" to list available commands, or explore system endpoints.',
      type: 'output',
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isMatrixActive, setIsMatrixActive] = useState(false);
  const historyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep the newest output in view without scrolling the page.
  useEffect(() => {
    const el = historyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history, isMatrixActive]);

  // Focus terminal input on click anywhere on terminal
  const focusInput = () => {
    inputRef.current?.focus();
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim();
    if (!cmd) return;

    const lowerCmd = cmd.toLowerCase();
    const parts = lowerCmd.split(' ');
    const baseCmd = parts[0];
    const arg = parts.slice(1).join(' ');

    let responseOutput = '';
    let responseType: 'output' | 'error' = 'output';

    // Matrix screen toggle off on any command except matrix itself
    if (isMatrixActive && baseCmd !== 'matrix') {
      setIsMatrixActive(false);
    }

    switch (baseCmd) {
      case 'help':
        responseOutput = `Available commands:
  about    - Displays professional background bio
  skills   - Lists technical core competencies and score percentages
  projects - Displays detailed interactive project registry
  project  - Show custom breakdown (Usage: "project <id>", e.g. "project 1")
  contact  - Outputs secure connection coordinates
  neofetch - Renders stylized ASCII system diagnostics configuration
  matrix   - Triggers terminal digital rain screen-saver overlay
  clear    - Clears active display history
  help     - Shows this interactive directory`;
        break;
      case 'about':
        responseOutput = `VIKAS MISHRA | Lead Software Engineer
--------------------------------------------------
Specialist in real-time, ultra-low latency multimedia architectures,
WebRTC synchronization streams, and responsive full-stack applications.
Driven by high-performance data pipelines and beautiful, precise interfaces.

Current status: Seeking collaborative engineering partnerships.`;
        break;
      case 'skills':
        responseOutput = `TECHNICAL COMPETENCIES:
--------------------------------------------------
Frontend Architecture         [███████████████████-] 95%
Scalable WebRTC Systems       [██████████████████--] 88%
API Design & Backend Sync     [██████████████████--] 90%
Real-time Performance Tuning  [████████████████████] 100%

Core technologies: React, TypeScript, Node.js, WebSockets, WebRTC, Tailwind, HLS.`;
        break;
      case 'projects':
        responseOutput = `FEATURED PROJECTS REGISTRY:
--------------------------------------------------
ID: 1  |  REEL ROOM
       |  Ultra-low latency watch-party app using WebSockets and WebRTC.
       
ID: 2  |  MULTI-STREAM PLAYER
       |  High-performance monitoring dashboard with player recycling.
       
ID: 3  |  CHAT BOX
       |  Offline-first reactive messaging client with conflict sync.

Tip: Type "project 1", "project 2", or "project 3" for deep architecture analysis.`;
        break;
      case 'project':
        if (arg === '1' || arg === 'reel-room') {
          responseOutput = `PROJECT ANALYTICS: REEL ROOM
--------------------------------------------------
ROLE: Lead Software Engineer
DURATION: 6 Months
TECH: React, WebRTC, WebSockets, Canvas, Node.js

CHALLENGE: Synchronizing multiple video timelines over variable latency networks.
SOLUTION: Developed a delta-time coordinate supervisor ensuring clients stay within 50ms drift.
FLOW: WebSocket room data -> Playback delta solver -> Render 4K multi-client layout.`;
        } else if (arg === '2' || arg === 'multi-stream' || arg === 'multi-stream-player') {
          responseOutput = `PROJECT ANALYTICS: MULTI-STREAM PLAYER
--------------------------------------------------
ROLE: Frontend Architect
DURATION: 4 Months
TECH: HLS.js, Web Audio API, IndexedDB, Tailwind

CHALLENGE: Preventing web tab crashes when rendering multiple 1080p live streams.
SOLUTION: Engineered an off-screen viewport recycler, unloading invisible nodes dynamically.
FLOW: Source URL feeds -> Viewport dynamic recycler -> GainNode audio mixer canvas.`;
        } else if (arg === '3' || arg === 'chat-box' || arg === 'chat') {
          responseOutput = `PROJECT ANALYTICS: CHAT BOX
--------------------------------------------------
ROLE: Full-Stack Developer
DURATION: 5 Months
TECH: GraphQL, PouchDB, CouchDB, motion, React

CHALLENGE: Resolving database synchronization conflicts when offline operations recover.
SOLUTION: Built a local updates ledger relying on vector clock version sorting.
FLOW: Key inputs -> Vector clock ledger -> PouchDB sync replication.`;
        } else {
          responseOutput = `Usage: "project <id>" (e.g., "project 1", "project 2", "project 3")`;
          responseType = 'error';
        }
        break;
      case 'contact':
        responseOutput = `CONNECT COORDINATES:
--------------------------------------------------
Email:    mvikas40020@gmail.com
Location: Delhi, India (UTC +5:30)
GitHub:   https://github.com/Vikasboolean

Status: Mailbox online. Drop a secure connection request!`;
        break;
      case 'neofetch':
        responseOutput = `                  .,-:;//;:=,
              . :H@@@MM@M#H/.,+%;,          vikas@mishra-pc
           ,/X+ +M@@M@MM@@@MS:+- -          ----------------
         X|M|X:  .XM@M@@MM@@@H: .X|X#       OS: MishraOS v2.4.0 (64-bit)
        X|X|H:     :MA@@MM@@M:  .H|X|M      Host: Custom Intel Core i9-14900K
       X|X|M:        .##M##X     .M|X|X     Kernel: RealTime-Preempt v6.8.0
      X|X|M:          ,X|X,       .M|X|X    Uptime: 247 days, 14 hours
     X|X|H:          .X|X|X.       .H|X|M   Shell: bash v5.2.15
     X|X|H:         .X|X|X|X.      .H|X|M   Resolution: 3840x2160 (HighDPI)
     X|X|M:         :M|X|X|H:      .M|X|X   DE: Minimal Terminal Workspace
      X|X|M:         .H|X|M.      .M|X|X    WM: Custom Sharp Grid Manager
       X|X|M:          .M.       .M|X|X     Terminal: React Virtual Console
        X|X|H:                  .H|X|M      CPU: Intel i9-14900K (24) @ 5.80GHz
         X|M|H:                .H|M|#       GPU: Dedicated NVIDIA RTX 4090
           ,/X+              .+- -          Memory: 64GB DDR5 / 128GB Swap
              . :H@@@MM@M#H/.,+%;,
                  .,-:;//;:=,`;
        break;
      case 'matrix':
        setIsMatrixActive(true);
        responseOutput = `Matrix system monitor initiated. Press any key to stop...`;
        break;
      case 'clear':
        setHistory([]);
        setInputVal('');
        return;
      default:
        responseOutput = `Command not recognized: "${cmd}". Type "help" for a list of valid operations.`;
        responseType = 'error';
    }

    setHistory((prev) => [
      ...prev,
      { id: `user-${Date.now()}-in`, command: cmd, output: '', type: 'input' },
      { id: `user-${Date.now()}-out`, command: '', output: responseOutput, type: responseType },
    ]);
    setInputVal('');
  };

  return (
    <div 
      onClick={focusInput}
      className="bg-[#0D0E0E] text-lime rounded-2xl p-5 font-mono text-[11px] md:text-xs h-[26rem] flex flex-col justify-between cursor-text select-text"
      id="terminal-emulator"
    >
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between border-b border-lime/20 pb-2 mb-2 select-none">
        <div className="flex items-center space-x-2">
          <Terminal className="w-3.5 h-3.5 text-lime" />
          <span className="text-[#FAF9F9]/80 font-bold">vikas-mishra@engineer: ~</span>
        </div>
        <div className="flex space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/40 border border-red-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40 border border-yellow-500/60" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/40 border border-green-500/60" />
        </div>
      </div>

      {/* Terminal History / Outputs */}
      <div ref={historyRef} className="flex-1 overflow-y-auto pr-1 flex flex-col space-y-1.5 terminal-scroll">
        {isMatrixActive ? (
          <div className="flex-1 flex flex-col items-center justify-center text-lime text-center space-y-4 py-8 animate-pulse select-none">
            <span className="font-bold tracking-widest text-sm">SYSTEM MATRIX FLOW ACTIVE</span>
            <div className="text-[10px] opacity-70 leading-relaxed font-mono">
              01010100 01001000 01000101 00100000 01001101 01000001 01010100 01010010 01001001 01011000<br/>
              01010011 01000101 01001110 01010011 01001111 01010010 00100000 01010011 01011001 01010011<br/>
              01000011 01001111 01001110 01001110 01000101 01000011 01010100 01010010 01000101 01000001
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); setIsMatrixActive(false); }}
              className="px-3 py-1 bg-lime/10 hover:bg-lime/20 border border-lime/40 text-lime text-[10px] font-bold tracking-widest cursor-pointer"
            >
              EXIT MONITOR MODE
            </button>
          </div>
        ) : (
          <>
            {history.map((log) => (
              <div key={log.id} className="leading-relaxed">
                {log.type === 'input' ? (
                  <div className="flex items-center space-x-1.5 text-[#FAF9F9]">
                    <span className="text-lime font-bold">$</span>
                    <span>{log.command}</span>
                  </div>
                ) : (
                  <pre className={`whitespace-pre-wrap ${
                    log.type === 'error' ? 'text-rose-400' : 'text-lime/90'
                  }`}>{log.output}</pre>
                )}
              </div>
            ))}
          </>
        )}
      </div>

      {/* Terminal Form/Input */}
      {!isMatrixActive && (
        <form onSubmit={handleCommandSubmit} className="flex items-center space-x-1.5 border-t border-lime/20 pt-2 mt-2">
          <span className="text-lime font-bold select-none">$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-[#FAF9F9] focus:ring-0 p-0 font-mono text-[11px] md:text-xs"
            placeholder="Type 'help' to see active commands..."
            id="terminal-input"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
          />
          <button 
            type="submit" 
            className="text-lime/60 hover:text-lime p-1 cursor-pointer"
            aria-label="Submit command"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </form>
      )}
    </div>
  );
};
