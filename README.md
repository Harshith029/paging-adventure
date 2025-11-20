🎮 Paging Adventure

Master Operating System Memory Management!

🔴 PLAY LIVE DEMO

Paging Adventure is a gamified, interactive simulator designed to teach Computer Science students about Operating System Paging, Page Replacement Algorithms (FIFO & LRU), and Multilevel Address Translation.

✨ Features

🕹️ Game Modes

Tutorial Mode: Meet the crew (OS, CPU, Disk) and learn the basics of frames and pages.

Arcade Mode: A fast-paced simulation where you handle CPU requests.

Visualize RAM Frames filling up.

Watch Page Faults vs Cache Hits happen in real-time.

Switch between FIFO (First-In, First-Out) and LRU (Least Recently Used) algorithms on the fly.

Kernel Log: Get plain-English explanations of why a page was evicted.

Boss Battle: Defeat the "Fragmentation Monster" by manually translating Hex Virtual Addresses into Physical Addresses using a 10-10-12 Multilevel Paging architecture.

🤖 Kernel-Bot v9.1 (AI Assistant)

A built-in ChatBot that answers your OS questions instantly.

Offline Mode: Uses a local dictionary for instant definitions of terms like "Thrashing", "TLB", and "Semaphores".

Online Mode: Connects to Google Gemini (if API key provided) for deep explanations.

🏆 Leaderboard

Track your high scores locally.

Export your leaderboard data to JSON.

🎨 Cyberpunk Aesthetic

Retro CRT scanline effects.

Glitch text animations.

Moving cyber-grid background.

🚀 How to Run Locally

If you want to modify the code or run it on your own machine:

Clone the repository:

git clone [https://github.com/Harshith029/paging-adventure.git](https://github.com/Harshith029/paging-adventure.git)
cd paging-adventure


Install Dependencies:

npm install


Start the Development Server:

npm start


The app will open at http://localhost:3000.

🌍 Deployment

This project is configured for GitHub Pages.

To update the live site after making changes:

Commit your changes:

git add .
git commit -m "Updated game features"
git push origin main


Deploy to GitHub Pages:

npm run deploy
