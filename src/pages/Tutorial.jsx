import React, { useState } from 'react';
import { CharOS, CharCPU, CharDisk } from '../components/Characters';
import { ArrowRight, BookOpen } from 'lucide-react';

const Tutorial = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      char: <CharOS />,
      title: "Welcome to the Kernel!",
      text: "I'm OS, the Operating System. My job is to manage memory. Think of RAM as a small desk and the Hard Disk as a giant, slow library."
    },
    {
      char: <CharCPU />,
      title: "The Hungry CPU",
      text: "I'm CPU! I execute instructions FAST. I need Data Pages immediately. If they aren't on the desk (RAM), I get angry!"
    },
    {
      char: <CharDisk />,
      title: "The Slow Disk",
      text: "I keep all the pages... but I am... so... slow. Retrieving a page from me causes a PAGE FAULT."
    },
    {
      char: <CharOS className="animate-bounce" />,
      title: "Your Mission",
      text: "Keep the CPU fed! Load pages into Frames. When RAM is full, you must decide who to kick out (Evict) to make space."
    }
  ];

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
      <div className="bg-white/90 dark:bg-slate-800/90 p-8 rounded-2xl shadow-2xl max-w-lg border-4 border-game-primary relative overflow-hidden backdrop-blur-sm">
        <div className="absolute top-0 left-0 w-full h-2 bg-game-primary"></div>
        
        <div className="mb-6 flex justify-center animate-bounce-short">
            {steps[step].char}
        </div>

        <h2 className="text-2xl font-bold mb-4 dark:text-white">{steps[step].title}</h2>
        <p className="text-slate-600 dark:text-slate-300 mb-8 text-lg leading-relaxed">
            {steps[step].text}
        </p>

        <div className="flex justify-between items-center">
            <div className="flex gap-1">
                {steps.map((_, i) => (
                    <div key={i} className={`h-2 w-2 rounded-full ${i === step ? 'bg-game-primary' : 'bg-slate-300'}`} />
                ))}
            </div>
            <button 
                onClick={() => {
                    if (step < steps.length - 1) setStep(step + 1);
                    else onComplete();
                }}
                className="flex items-center gap-2 bg-game-primary hover:bg-blue-600 text-white px-6 py-3 rounded-full font-bold transition-all shadow-lg hover:shadow-blue-500/50"
            >
                {step === steps.length - 1 ? "Start Arcade" : "Next"} <ArrowRight size={20} />
            </button>
        </div>
      </div>
    </div>
  );
};

export default Tutorial;