import React, { useEffect, useState } from 'react';
import { Trophy, Download, Upload } from 'lucide-react';

const Leaderboard = ({ newScore }) => {
  const [scores, setScores] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('paging-leaderboard') || '[]');
    if (newScore !== null && newScore !== undefined) {
      // Prevent duplicate consecutive saves or just clean logic
      const updated = [...saved, { date: new Date().toISOString(), score: newScore }]
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);
      setScores(updated);
      localStorage.setItem('paging-leaderboard', JSON.stringify(updated));
    } else {
      setScores(saved);
    }
  }, [newScore]);

  const exportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(scores));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "leaderboard.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="bg-white/10 dark:bg-slate-800/50 backdrop-blur-md p-6 rounded-xl text-slate-800 dark:text-white max-w-md mx-auto border border-game-primary/30 shadow-2xl">
      <div className="flex justify-between items-center mb-4">
        <h3 className="flex items-center gap-2 font-bold text-xl text-yellow-500">
          <Trophy className="fill-yellow-500" /> Leaderboard
        </h3>
        <button onClick={exportData} className="text-xs bg-slate-200 dark:bg-slate-700 p-2 rounded hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
          <Download size={14} />
        </button>
      </div>
      <div className="space-y-2">
        {scores.map((s, i) => (
          <div key={i} className="flex justify-between bg-white/50 dark:bg-slate-700/50 p-3 rounded border border-slate-200 dark:border-slate-600">
            <span className="text-sm">{new Date(s.date).toLocaleDateString()}</span>
            <span className="font-mono font-bold text-game-success">{s.score} pts</span>
          </div>
        ))}
        {scores.length === 0 && <p className="text-slate-500 text-center italic">No scores recorded yet.</p>}
      </div>
    </div>
  );
};

export default Leaderboard;