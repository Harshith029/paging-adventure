import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot, Loader2, Sparkles, Globe } from 'lucide-react';

// --- LOCAL KNOWLEDGE BASE (Offline Mode) ---
const OFF_LINE_KNOWLEDGE = {
  "paging": "Paging is a memory management scheme that eliminates the need for contiguous allocation of physical memory. It breaks logical memory into blocks called 'pages' and physical memory into 'frames'.",
  "frame": "A Frame is a fixed-size block of physical memory (RAM). The OS loads 'Pages' into these 'Frames'.",
  "page table": "A Page Table is a data structure used by the virtual memory system to store the mapping between virtual addresses and physical addresses.",
  "fragmentation": "Fragmentation occurs when memory is broken into small, non-contiguous blocks. Paging solves 'external fragmentation' but can cause 'internal fragmentation' (wasted space inside a page).",
  "thrashing": "Thrashing happens when the system spends more time swapping pages in and out of memory than executing actual tasks, usually because RAM is full.",
  "fifo": "FIFO (First-In, First-Out) is a page replacement algorithm. It treats memory like a queue: the page that has been in memory the longest is the one evicted first.",
  "lru": "LRU (Least Recently Used) is a page replacement algorithm. It evicts the page that hasn't been used for the longest period of time, assuming it's the least likely to be needed soon.",
  "mmu": "The MMU (Memory Management Unit) is a hardware component that translates virtual addresses to physical addresses at runtime.",
  "tlb": "The TLB (Translation Lookaside Buffer) is a small, super-fast hardware cache inside the CPU that stores recent virtual-to-physical address translations to speed up access.",
  "segmentation": "Segmentation is a memory management technique that divides memory into variable-size segments based on logical units (like code, stack, heap), unlike Paging which uses fixed sizes.",
  "virtual memory": "Virtual Memory creates an illusion of a large main memory. It allows execution of processes that are not completely in memory by swapping parts to the disk.",
  "dirty bit": "A 'Dirty Bit' is a flag in the page table entry that indicates if a page has been modified. If set, the page must be written back to disk before eviction.",
  "demand paging": "Demand Paging is a strategy where pages are loaded into memory only when they are actually requested (demanded) by the program during execution.",
  "belady": "Belady's Anomaly is a phenomenon in FIFO where increasing the number of page frames actually increases the number of page faults for certain access patterns.",
  "locality": "Locality of Reference is the tendency of a processor to access the same set of memory locations repetitively over a short period of time.",
  "hit ratio": "Hit Ratio is the percentage of memory accesses where the data is found in the cache (or RAM) without needing to go to the disk.",
  "cpu": "The Central Processing Unit (CPU) is the brain of the computer. It executes instructions. In this game, it gets angry if data isn't ready!",
  "kernel": "The Kernel is the core of the Operating System. It manages system resources like memory (RAM) and CPU time."
};

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'system', text: "Greetings! I am Kernel-Bot. I have access to the Global Data Highway. Ask me any OS definition!" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // ⚠️ IMPORTANT: To use Real Google Search, paste your Gemini API Key here.
  const apiKey = ""; 

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      if (!apiKey) {
        // --- OFFLINE MODE (Enhanced) ---
        await new Promise(r => setTimeout(r, 600)); // Slight thinking delay
        
        const lowerInput = input.toLowerCase();
        let replyText = "I'm operating in Offline Mode. I couldn't find a specific definition for that in my local database. Try keywords like 'FIFO', 'Paging', 'TLB', or 'Thrashing'.";
        
        // Basic keyword search in local DB
        for (const [key, val] of Object.entries(OFF_LINE_KNOWLEDGE)) {
            if (lowerInput.includes(key)) {
                replyText = val;
                break;
            }
        }
        
        setMessages(prev => [...prev, { role: 'bot', text: replyText }]);
      } else {
        // --- ONLINE MODE WITH GOOGLE SEARCH ---
        const systemPrompt = `
          You are an expert Operating System Tutor.
          The user is asking a question about OS concepts.
          Use Google Search to find the most accurate, technical, yet easy-to-understand answer.
          Keep the answer concise (max 3 sentences).
          If the user asks for a definition, give the standard textbook definition.
        `;

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                contents: [{ 
                    parts: [{ text: systemPrompt + "\n\nUser Question: " + input }] 
                }],
                // THIS ENABLES INTERNET ACCESS (Google Search Grounding)
                tools: [{ google_search: {} }] 
              }),
            }
        );

        if (!response.ok) throw new Error("API Error");

        const data = await response.json();
        let aiText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        
        // Check if grounded (search used)
        const grounding = data.candidates?.[0]?.groundingMetadata;
        if (grounding && grounding.groundingChunks) {
            aiText += " 🌐"; // Add a web icon if search was used
        }

        setMessages(prev => [...prev, { role: 'bot', text: aiText || "I couldn't connect to the mainframe." }]);
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'bot', text: "Connection Error: Please check your API Key or internet connection." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[10000] font-sans">
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="group relative bg-game-primary hover:bg-blue-600 text-white p-4 rounded-full shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all hover:scale-110 active:scale-95"
        >
          <Bot size={32} />
          <span className="absolute -top-2 -right-2 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-sky-500"></span>
          </span>
          <div className="absolute bottom-full right-0 mb-3 px-3 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            AI Tutor Online
          </div>
        </button>
      )}

      {isOpen && (
        <div className="bg-white dark:bg-slate-900 w-80 md:w-96 h-[500px] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 flex flex-col overflow-hidden animate-pop-in">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              {apiKey ? <Globe size={18} className="animate-pulse" /> : <Sparkles size={18} />}
              <div>
                <h3 className="font-bold text-sm">Kernel-Bot v9000</h3>
                <p className="text-[10px] text-blue-200 flex items-center gap-1">
                   {apiKey ? "Creating Live Connection..." : "Local Database Mode"}
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-950">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className={`max-w-[85%] p-3 rounded-2xl text-sm shadow-sm leading-relaxed ${
                    m.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-tl-none'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none border border-slate-200 dark:border-slate-700 flex items-center gap-1">
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100"></span>
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={apiKey ? "Search Google..." : "Ask definitions (e.g. Paging)..."}
                className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none dark:text-white placeholder:text-slate-400"
              />
              <button 
                type="submit"
                disabled={!input.trim() || isTyping}
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white p-2 rounded-full transition-colors shadow-lg shadow-blue-500/30"
              >
                {isTyping ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBot;