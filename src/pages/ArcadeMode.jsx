import React, { useState, useEffect, useRef } from 'react';
import { runFIFO, runLRU } from '../utils/pagingAlgorithms';
import FrameVisualizer from '../components/FrameVisualizer';
import { Play, Pause, RefreshCcw, Zap, Terminal, Info } from 'lucide-react';
import confetti from 'canvas-confetti';

const ArcadeMode = ({ onFinish }) => {
  const [frames, setFrames] = useState([null, null, null]);
  const [queue, setQueue] = useState([]); 
  const [lastUsed, setLastUsed] = useState(new Map()); 
  const [algo, setAlgo] = useState('FIFO');
  
  const [requests, setRequests] = useState([]);
  const [score, setScore] = useState(0);
  const [faults, setFaults] = useState(0);
  const [ops, setOps] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  
  // Visual Feedback States
  const [shake, setShake] = useState(false);
  const [lastAction, setLastAction] = useState(null); // 'HIT' or 'FAULT'
  
  // NEW: Explanation State
  const [explanation, setExplanation] = useState({
    title: "System Ready",
    text: "Waiting for CPU requests... Click a page to begin.",
    type: "neutral" // neutral, success, error
  });
  const logEndRef = useRef(null);

  useEffect(() => {
    const r = Array.from({length: 50}, () => Math.floor(Math.random() * 6) + 1);
    setRequests(r);
  }, []);

  useEffect(() => {
    let interval;
    if (isPlaying && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0) {
      setIsPlaying(false);
      onFinish(score);
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    }
    return () => clearInterval(interval);
  }, [isPlaying, timeLeft, score, onFinish]);

  const handleRequest = (page) => {
    if (!isPlaying && timeLeft > 0) setIsPlaying(true);
    if (timeLeft <= 0) return;

    setOps(o => o + 1);

    let result;
    if (algo === 'FIFO') {
      result = runFIFO(frames, page, queue);
      setQueue(result.queue);
    } else {
      result = runLRU(frames, page, lastUsed, Date.now());
      setLastUsed(result.lastUsed);
    }

    setFrames(result.frames);

    // --- LOGIC EXPLANATION GENERATOR ---
    const frameIndex = result.frames.indexOf(page);
    let expl = {};

    if (result.status === 'HIT') {
        expl = {
            title: "CACHE HIT (+100 pts)",
            text: `Great! Page ${page} was already found in Frame ${frameIndex}. The CPU accessed it instantly from RAM without needing the slow Disk.`,
            type: "success"
        };
        setScore(s => s + 100);
        setLastAction('HIT');
        confetti({ particleCount: 10, spread: 30, startVelocity: 10, origin: { x: 0.5, y: 0.5 }, colors: ['#22c55e'] });
    } else {
        // It's a FAULT
        if (result.victim === null) {
            expl = {
                title: "PAGE FAULT (Compulsory)",
                text: `Page ${page} wasn't in RAM. Since Frame ${frameIndex} was empty, we loaded it from Disk. No penalty for eviction, but fetching from disk is slow.`,
                type: "warning"
            };
        } else {
            // Replacement happened
            const reason = algo === 'FIFO' 
                ? `it was the "First In" (oldest loaded)` 
                : `it wasn't used for the longest time`;
            
            expl = {
                title: `PAGE FAULT & EVICTION (-50 pts)`,
                text: `RAM was full! We needed space for Page ${page}. The ${algo} algorithm chose to evict Page ${result.victim} from Frame ${frameIndex} because ${reason}.`,
                type: "error"
            };
        }

        setFaults(f => f + 1);
        setScore(s => Math.max(0, s - 50));
        setLastAction('FAULT');
        setShake(true);
        setTimeout(() => setShake(false), 500);
    }
    setExplanation(expl);
    // -----------------------

    setRequests(prev => prev.slice(1));
  };

  return (
    <div className={`max-w-6xl mx-auto p-6 transition-transform ${shake ? 'animate-shake' : ''}`}>
      
      {/* Header HUD */}
      <div className="flex justify-between items-center mb-6 bg-white/90 dark:bg-slate-900/80 p-6 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 backdrop-blur-md">
        <div>
            <h2 className="text-2xl font-black dark:text-white tracking-tight">ARCADE CHALLENGE</h2>
            <div className="flex items-center gap-2 text-sm text-slate-500 font-mono mt-1">
              <span className="w-2 h-2 bg-game-accent rounded-full animate-pulse"></span>
              ALGORITHM: <span className="text-game-accent font-bold">{algo}</span>
            </div>
        </div>
        <div className="text-right">
            <div className="text-4xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 drop-shadow-lg">
              {score.toString().padStart(5, '0')}
            </div>
            <div className={`font-bold font-mono ${timeLeft < 10 ? 'text-red-500 animate-pulse' : 'text-slate-400'}`}>
                TIME_LEFT: {timeLeft}s
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Request Stream */}
        <div className="bg-slate-100/50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-inner h-[600px] overflow-hidden relative flex flex-col">
            <h3 className="font-bold text-slate-500 mb-4 uppercase text-xs tracking-widest text-center">Incoming Stream</h3>
            <div className="space-y-3 relative flex-1 overflow-hidden">
                {requests.slice(0, 8).map((req, i) => (
                    <button
                        key={i}
                        disabled={i !== 0}
                        onClick={() => handleRequest(req)}
                        className={`
                            w-full p-4 rounded-xl font-black text-xl shadow-lg transition-all transform duration-300 flex justify-between items-center group
                            ${i === 0 
                                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white scale-105 z-10 ring-4 ring-blue-500/20 hover:scale-110 cursor-pointer' 
                                : 'bg-white dark:bg-slate-800 text-slate-400 scale-95 opacity-60 cursor-not-allowed grayscale'
                            }
                        `}
                    >
                        <span>PAGE_{req}</span>
                        {i === 0 && <Zap size={16} className="animate-bounce-short" />}
                    </button>
                ))}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-slate-100 dark:from-[#0f172a] to-transparent pointer-events-none"></div>
            </div>
        </div>

        {/* Memory & Controls */}
        <div className="lg:col-span-2 flex flex-col gap-6">
            
            {/* --- NEW: Kernel Explanation Log --- */}
            <div className={`p-4 rounded-xl border-l-4 shadow-md transition-all duration-300 ${
                explanation.type === 'success' ? 'bg-green-50 dark:bg-green-900/20 border-green-500' :
                explanation.type === 'error' ? 'bg-red-50 dark:bg-red-900/20 border-red-500' :
                explanation.type === 'warning' ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500' :
                'bg-slate-50 dark:bg-slate-800 border-slate-400'
            }`}>
                <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${
                        explanation.type === 'success' ? 'bg-green-200 text-green-800' :
                        explanation.type === 'error' ? 'bg-red-200 text-red-800' :
                        'bg-slate-200 text-slate-800'
                    }`}>
                        <Terminal size={20} />
                    </div>
                    <div>
                        <h4 className={`font-bold text-sm uppercase mb-1 ${
                            explanation.type === 'success' ? 'text-green-700 dark:text-green-400' :
                            explanation.type === 'error' ? 'text-red-700 dark:text-red-400' :
                            'text-slate-700 dark:text-slate-300'
                        }`}>
                            {explanation.title}
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {explanation.text}
                        </p>
                    </div>
                </div>
            </div>

            {/* Frame Viz */}
            <div className="flex-1 bg-slate-800/30 p-8 rounded-3xl border border-slate-700/50 backdrop-blur-sm relative min-h-[250px]">
               <div className="absolute top-4 left-4 text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                 <Info size={12}/> Physical RAM
               </div>
               <div className="mt-6">
                 <FrameVisualizer frames={frames} label="" />
               </div>
            </div>
            
            {/* Stats Bar */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-red-500/10 border border-red-500/30 p-4 rounded-xl text-red-400 font-mono text-center">
                    <div className="text-3xl font-black">{faults}</div>
                    <div className="text-[10px] uppercase tracking-widest opacity-70">System Faults</div>
                </div>
                <div className="bg-green-500/10 border border-green-500/30 p-4 rounded-xl text-green-400 font-mono text-center">
                    <div className="text-3xl font-black">{ops}</div>
                    <div className="text-[10px] uppercase tracking-widest opacity-70">Total Operations</div>
                </div>
            </div>

            {/* Controls */}
            <div className="flex gap-3 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-lg items-center">
                <select 
                    className="bg-slate-100 dark:bg-slate-900 border-none rounded-lg px-4 py-2 font-bold text-sm focus:ring-2 focus:ring-game-primary outline-none dark:text-white"
                    value={algo}
                    onChange={(e) => setAlgo(e.target.value)}
                    disabled={isPlaying}
                >
                    <option value="FIFO">FIFO Strategy</option>
                    <option value="LRU">LRU Strategy</option>
                </select>
                
                <div className="h-6 w-px bg-slate-700 mx-2"></div>

                <button 
                    onClick={() => setIsPlaying(!isPlaying)} 
                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-bold text-white transition-colors ${isPlaying ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-green-600 hover:bg-green-700'}`}
                >
                    {isPlaying ? <><Pause size={18}/> PAUSE</> : <><Play size={18}/> START</>}
                </button>
                <button 
                    onClick={() => window.location.reload()}
                    className="p-3 bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-white rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                    title="Restart Level"
                >
                    <RefreshCcw size={18} />
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ArcadeMode;