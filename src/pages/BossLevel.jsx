import React, { useState, useRef, useEffect } from 'react';
import { translateAddress } from '../utils/addressTranslation';
import { AlertTriangle, CheckCircle, Shield, Terminal, Crosshair } from 'lucide-react';
import confetti from 'canvas-confetti';

const BossLevel = () => {
  const [inputHex, setInputHex] = useState('1A2B3C4D');
  const [result, setResult] = useState(null);
  const [bossHealth, setBossHealth] = useState(100);
  
  // NEW: Explanation State for "Combat Analysis"
  const [explanation, setExplanation] = useState({
    title: "Awaiting Target Coordinates",
    text: "Enter a Virtual Address to initialize the MMU translation sequence.",
    type: "neutral"
  });

  const handleAttack = () => {
    const data = translateAddress(inputHex);
    setResult(data);
    
    // Game Logic: Attack the boss by translating correctly
    const damage = 20;
    const newHealth = Math.max(0, bossHealth - damage);
    setBossHealth(newHealth);

    // --- GENERATE COMBAT LOGIC EXPLANATION ---
    if (newHealth === 0) {
        setExplanation({
            title: "SYSTEM VICTORY!",
            text: "Target destroyed! The Fragmentation Monster has been defragmented into oblivion.",
            type: "success"
        });
        confetti({ particleCount: 200, spread: 100, origin: { y: 0.6 } });
    } else {
        setExplanation({
            title: "DIRECT HIT! (-20 HP)",
            text: `Translation successful! The MMU used the top 10 bits (${data.directory.binary}) to find Page Directory Entry #${data.directory.decimal}. Then, the middle 10 bits (${data.table.binary}) located Page Table Entry #${data.table.decimal}. Finally, the offset was applied.`,
            type: "success"
        });
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* BOSS STATUS HUD */}
      <div className="bg-gradient-to-r from-purple-900 to-slate-900 p-8 rounded-2xl text-white shadow-2xl mb-8 relative overflow-hidden border-4 border-purple-500/50">
        <div className="absolute top-0 right-0 opacity-20 p-10 animate-pulse">
            <Shield size={200} />
        </div>
        
        <div className="relative z-10">
            <h1 className="text-4xl md:text-6xl font-black mb-2 tracking-tighter glitch" data-text="FRAGMENTATION MONSTER">FRAGMENTATION MONSTER</h1>
            <div className="w-full bg-slate-700 h-8 rounded-full overflow-hidden border-2 border-slate-500 relative shadow-inner">
                <div 
                    className="bg-gradient-to-r from-red-500 to-orange-500 h-full transition-all duration-500 relative" 
                    style={{width: `${bossHealth}%`}}
                >
                    <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </div>
            </div>
            <p className="mt-2 font-mono text-red-300 font-bold text-right">{bossHealth}/100 HP</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* LEFT PANEL: CONTROLS */}
        <div className="bg-white dark:bg-game-surface p-6 rounded-xl shadow-lg border-2 border-game-primary backdrop-blur-sm flex flex-col gap-6">
            <div>
                <h2 className="text-xl font-bold mb-4 dark:text-white flex items-center gap-2">
                    <Crosshair className="text-red-500" /> Weapon Control (MMU)
                </h2>
                <div className="mb-2">
                    <label className="block text-sm font-bold text-slate-500 mb-1">Target Virtual Address (Hex)</label>
                    <div className="flex gap-2">
                        <span className="p-3 bg-slate-100 dark:bg-slate-700 rounded font-mono dark:text-white font-bold">0x</span>
                        <input 
                            value={inputHex}
                            onChange={(e) => setInputHex(e.target.value.replace(/[^0-9a-fA-F]/g, ''))}
                            className="flex-1 p-3 border rounded font-mono text-lg dark:bg-slate-800 dark:text-white uppercase focus:ring-2 focus:ring-game-primary outline-none tracking-widest"
                            maxLength={8}
                        />
                        <button 
                            onClick={handleAttack}
                            disabled={bossHealth === 0}
                            className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded font-bold shadow-lg transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            FIRE
                        </button>
                    </div>
                </div>
            </div>

            {/* Binary Visualizer */}
            {result && (
                <div className="animate-pop-in bg-slate-900 p-5 rounded-lg text-green-400 font-mono text-sm space-y-4 border border-green-500/30 shadow-inner">
                    <div className="flex flex-col gap-1 border-b border-slate-700 pb-3">
                        <span className="text-xs text-slate-500 uppercase tracking-widest">Raw Binary Stream</span>
                        <span className="text-base break-all tracking-widest">{result.binary.match(/.{1,4}/g).join(' ')}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="bg-indigo-900/30 p-2 rounded border border-indigo-500/50">
                            <div className="text-[10px] text-indigo-300 font-bold mb-1">DIRECTORY (10)</div>
                            <div className="text-xl font-bold text-white">{result.directory.decimal}</div>
                            <div className="text-[10px] opacity-50">{result.directory.hex}</div>
                        </div>
                        <div className="bg-purple-900/30 p-2 rounded border border-purple-500/50">
                            <div className="text-[10px] text-purple-300 font-bold mb-1">TABLE (10)</div>
                            <div className="text-xl font-bold text-white">{result.table.decimal}</div>
                            <div className="text-[10px] opacity-50">{result.table.hex}</div>
                        </div>
                        <div className="bg-emerald-900/30 p-2 rounded border border-emerald-500/50">
                            <div className="text-[10px] text-emerald-300 font-bold mb-1">OFFSET (12)</div>
                            <div className="text-xl font-bold text-white">{result.offset.hex}</div>
                            <div className="text-[10px] opacity-50">Byte Loc</div>
                        </div>
                    </div>
                </div>
            )}
        </div>

        {/* RIGHT PANEL: COMBAT ANALYSIS (EXPLANATION) */}
        <div className="flex flex-col gap-4">
             <div className={`p-6 rounded-xl border-l-4 shadow-md transition-all duration-500 h-full ${
                explanation.type === 'success' ? 'bg-green-50 dark:bg-green-900/20 border-green-500' :
                explanation.type === 'error' ? 'bg-red-50 dark:bg-red-900/20 border-red-500' :
                'bg-slate-100 dark:bg-slate-800 border-slate-400'
            }`}>
                <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl shadow-sm ${
                        explanation.type === 'success' ? 'bg-green-500 text-white' :
                        explanation.type === 'error' ? 'bg-red-500 text-white' :
                        'bg-slate-300 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                    }`}>
                        <Terminal size={24} />
                    </div>
                    <div>
                        <h4 className={`font-black text-lg uppercase mb-2 tracking-wide ${
                            explanation.type === 'success' ? 'text-green-700 dark:text-green-400' :
                            explanation.type === 'error' ? 'text-red-700 dark:text-red-400' :
                            'text-slate-700 dark:text-slate-300'
                        }`}>
                            {explanation.title}
                        </h4>
                        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                            {explanation.text}
                        </p>
                        
                        {/* Educational Hint */}
                        {result && (
                             <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700 text-sm text-slate-500 dark:text-slate-400 italic">
                                💡 <strong>Tactical Insight:</strong> The OS uses these two indices (Directory & Table) to navigate the hierarchy, ensuring we don't waste memory storing one giant table for the entire address space.
                             </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default BossLevel;