import React from 'react';

const FrameVisualizer = ({ frames, label = "Physical RAM" }) => {
  return (
    <div className="bg-white/50 dark:bg-game-surface/50 p-6 rounded-2xl shadow-inner border border-slate-200 dark:border-slate-700 backdrop-blur-sm">
      {label && (
        <h3 className="text-xs font-black uppercase text-slate-400 mb-4 tracking-[0.2em] flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          {label}
        </h3>
      )}
      
      <div className="flex flex-wrap justify-center gap-6">
        {frames.map((page, i) => (
          // Changed from relative/absolute to flex-col for better spacing
          <div key={i} className="flex flex-col items-center gap-2 group">
            <div 
              className={`
                w-20 h-24 flex flex-col items-center justify-center rounded-xl border-2 text-3xl font-black transition-all duration-300 shadow-lg relative overflow-hidden
                ${page !== null 
                  ? 'border-blue-500 bg-gradient-to-br from-blue-500/10 to-blue-600/20 text-blue-600 dark:text-blue-400 shadow-blue-500/20 scale-100' 
                  : 'border-dashed border-slate-300 dark:border-slate-700 text-slate-300 dark:text-slate-700 scale-95'
                }
              `}
            >
              {/* Scanline effect inside the frame */}
              {page !== null && (
                 <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-400/10 to-transparent opacity-30 animate-scanline pointer-events-none"></div>
              )}
              
              {page !== null ? (
                <span className="relative z-10 drop-shadow-md">{page}</span>
              ) : (
                <span className="text-xs font-mono opacity-50">FREE</span>
              )}
            </div>
            
            {/* Label is now a flex item, ensuring it stays visible */}
            <div className="px-2 py-1 bg-slate-200 dark:bg-slate-800 rounded text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 tracking-wider border border-slate-300 dark:border-slate-700 group-hover:border-game-primary transition-colors">
              FRAME_{i}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FrameVisualizer;