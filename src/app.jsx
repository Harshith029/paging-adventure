import React, { useState, useEffect } from 'react';
import { Monitor, PlayCircle, Layers, Info, Moon, Sun, Trophy } from 'lucide-react';
import Tutorial from './pages/Tutorial';
import ArcadeMode from './pages/ArcadeMode';
import BossLevel from './pages/BossLevel';
import Leaderboard from './components/Leaderboard';
import ChatBot from './components/chatbot'; // <--- This import is required

const App = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [view, setView] = useState('home');
  const [lastScore, setLastScore] = useState(null);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  const renderView = () => {
    switch(view) {
      case 'tutorial': return <div className="animate-pop-in"><Tutorial onComplete={() => setView('arcade')} /></div>;
      case 'arcade': return <div className="animate-pop-in"><ArcadeMode onFinish={(score) => { setLastScore(score); setView('leaderboard'); }} /></div>;
      case 'boss': return <div className="animate-pop-in"><BossLevel /></div>;
      case 'leaderboard': 
        return (
            <div className="p-8 animate-pop-in flex flex-col items-center">
                <Leaderboard newScore={lastScore} />
                <button 
                  onClick={() => setView('home')} 
                  className="mt-8 px-8 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg border border-game-primary/50 shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all"
                >
                  Return to Main Menu
                </button>
            </div>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center min-h-[80vh] space-y-12 z-10 relative">
             {/* Hero Title with Glitch Effect */}
             <div className="text-center animate-float space-y-4">
               <div className="inline-block px-4 py-1 rounded-full bg-game-primary/10 border border-game-primary/30 text-game-primary text-xs font-bold tracking-widest mb-2">
                  OPERATING SYSTEM SIMULATION
               </div>
               
               {/* Glitch Text Wrapper */}
               <h1 
                 className="text-6xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 drop-shadow-2xl tracking-tighter glitch"
                 data-text="PAGING ADVENTURE"
               >
                  PAGING<br/>ADVENTURE
               </h1>
               
               <p className="text-xl text-slate-500 dark:text-slate-400 max-w-md mx-auto font-medium">
                  Master memory management in a cyber-retro arcade world.
               </p>
             </div>
             
             {/* Menu Grid */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl px-4">
                <MenuCard 
                    title="Tutorial" 
                    icon={<Info size={32}/>} 
                    desc="Initialize your kernel knowledge." 
                    onClick={() => setView('tutorial')} 
                    color="text-green-400"
                    borderColor="hover:border-green-500/50"
                    glowColor="group-hover:shadow-green-500/20"
                />
                <MenuCard 
                    title="Arcade Mode" 
                    icon={<PlayCircle size={32}/>} 
                    desc="Survive the infinite request stream." 
                    onClick={() => setView('arcade')} 
                    color="text-blue-400"
                    borderColor="hover:border-blue-500/50"
                    glowColor="group-hover:shadow-blue-500/20"
                />
                <MenuCard 
                    title="Boss Battle" 
                    icon={<Layers size={32}/>} 
                    desc="Defeat the Fragmentation Monster." 
                    onClick={() => setView('boss')} 
                    color="text-purple-400"
                    borderColor="hover:border-purple-500/50"
                    glowColor="group-hover:shadow-purple-500/20"
                />
             </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050b14] text-slate-900 dark:text-game-text transition-colors duration-300 pixel-font relative overflow-x-hidden crt">
      
      {/* Animated Background Grid */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-30 dark:opacity-30">
         <div className="absolute inset-0 cyber-grid h-[200%] w-full"></div>
         <div className="absolute inset-0 bg-gradient-to-t from-[#050b14] via-transparent to-transparent"></div>
      </div>

      {/* Navigation Bar */}
      <nav className="p-4 border-b border-slate-200 dark:border-slate-800/50 flex justify-between items-center relative z-20 bg-white/50 dark:bg-[#050b14]/50 backdrop-blur-md">
        <div className="flex items-center gap-2 font-bold text-xl cursor-pointer hover:text-game-primary transition-colors" onClick={() => setView('home')}>
            <div className="p-1 bg-game-primary rounded text-white shadow-[0_0_10px_#3b82f6]"><Monitor size={20} /></div>
            <span className="tracking-widest">PageLabs</span>
        </div>
        <div className="flex gap-4">
          <button className="hover:text-yellow-400 transition-colors" onClick={() => setView('leaderboard')}><Trophy size={20} /></button>
          <button onClick={() => setDarkMode(!darkMode)} className="hover:text-purple-400 transition-colors">
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </nav>
      
      <main className="container mx-auto relative z-10 pt-6 pb-24">
        {renderView()}
      </main>

      {/* Global Chat Bot: This line adds the bot to the page */}
      <ChatBot />
    </div>
  );
};

const MenuCard = ({ title, icon, desc, onClick, color, borderColor, glowColor }) => (
    <button 
        onClick={onClick}
        className={`group relative overflow-hidden p-8 rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/50 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] text-left backdrop-blur-sm ${borderColor} hover:shadow-2xl ${glowColor}`}
    >
        <div className={`mb-4 transition-colors duration-300 ${color}`}>
            {icon}
        </div>
        <h3 className="text-2xl font-black mb-2 dark:text-white group-hover:text-white transition-colors tracking-tight uppercase">{title}</h3>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{desc}</p>
        
        {/* Hover Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
    </button>
);

export default App;