# Paging Adventure — README

**Paging Adventure**
*Master Operating System Memory Management — gamified, interactive, and fun.* 🎮🧠

---

## 🛠️ Tech Stack

* **Frontend:** React.js (Hooks, Functional Components)
* **Styling:** Tailwind CSS (Animations, Responsive Design)
* **Icons:** Lucide React
* **Effects:** Canvas Confetti
* **Build Tool:** Create React App / Webpack

---

## 🎮 What is Paging Adventure?

Paging Adventure is a gamified, interactive simulator designed to teach CS students how paging, page replacement algorithms (FIFO & LRU), and multilevel address translation work — *by playing*. The site blends visual simulators, puzzles, and a boss-level translation challenge to make core OS concepts stick.

---

## ✨ Features

* **Game Modes**

  * **Tutorial Mode:** Meet the crew (OS, CPU, Disk, Caching) and learn frames & pages.
  * **Arcade Mode:** Fast-paced simulation — feed CPU requests, avoid page faults, chain combos for high score.
  * **Puzzle Mode:** Predict page evictions and reason about replacement algorithms.
  * **Boss Battle:** Defeat the *Fragmentation Monster* by manually translating Hex virtual addresses into physical addresses using a `10-10-12` multilevel paging architecture.
* **Algorithms:** Switch live between **FIFO** and **LRU**.
* **Visuals:** RAM frame visualizer, timeline of hits vs faults, kernel log with plain-English explanations.
* **Kernel-Bot v9.1 (AI Assistant):**

  * **Offline Mode:** Local dictionary for terms like *Thrashing*, *TLB*, *Semaphores*.
  * **Online Mode (optional):** Connect to Google Gemini for deep explanations (requires API key).
* **Leaderboard:** Local high-scores persisted in `localStorage`, exportable to JSON.
* **Aesthetic:** Cyberpunk styling — CRT scanlines, glitch text, animated cyber-grid.
* **Accessibility:** Keyboard controls for stepping, semantic markup, responsive layout.
* **Extras:** Export game snapshots & traces, confetti on achievements.

---

## 🔴 Live Demo

https://harshith029.github.io/paging-adventure/

---

## 🚀 Quickstart — Run Locally

1. **Clone the repository**

```bash
git clone https://github.com/Harshith029/paging-adventure.git
cd paging-adventure
```

2. **Install dependencies**

```bash
npm install
```

3. **Start the dev server**

```bash
npm start
```

Open: `http://localhost:3000`

---

## 🧪 Scripts

* `npm start` — Start dev server (CRA dev mode)
* `npm run build` — Create production build
* `npm test` — Run unit tests (Jest + React Testing Library)
* `npm run lint` — Run ESLint checks
* `npm run deploy` — Deploy to GitHub Pages (if configured)

> If you plan to use `npm run deploy`, we recommend `gh-pages` package and a `homepage` field in `package.json`. Example:

```json
"homepage": "https://<your-username>.github.io/paging-adventure"
```

---

## ⚙️ Configuration & Optional Features

### Gemini (Online Kernel-Bot)

To enable online explanations via Google Gemini:

1. Create a `.env.local` in project root.
2. Add your API key:

```
REACT_APP_GEMINI_API_KEY=your_gemini_api_key_here
```

The app only uses the key when you explicitly enable **Online Mode** in Kernel-Bot settings.

### Leaderboard Export

Leaderboard data is stored in `localStorage`. Use **Export** to download JSON, or **Import** to restore.

---

## 🧭 Project Structure

```
/public
/src
  /assets
  /components
  /pages
  /shared
  /utils
  index.jsx
  App.jsx
package.json
tailwind.config.js
README.md
```

---

## ✅ Accessibility & Responsiveness

* Keyboard shortcuts for stepping through traces, pausing, and opening explanation pane.
* Contrast-checked colors, ARIA labels on interactive controls.
* Fully responsive layout with mobile-first behavior.

---

## 🧩 How the Game Teaches

* **Immediate feedback:** A Kernel Log explains why each eviction or page fault happened in simple English.
* **Interactive translation:** In Boss level, you perform each index lookup in multilevel paging; correct steps unlock boss HP.
* **Scoring:** Encourages repeated play and mastery.

---

## 🛠️ Development Notes & Tips

* **LRU implementation:** For strict LRU use a linked list / usage history to track exact recency; simplified "move-to-end" works well for demonstration.
* **Performance:** Memoize translation routines and heavy simulators to avoid re-render storms.
* **Assets:** Use inline SVG sprites for characters to keep the bundle small.
* **Sound:** Add optional audio assets; include a master toggle for accessibility.

---

## 📦 Deployment (GitHub Pages)

1. Add `homepage` in `package.json`:

```json
"homepage": "https://<your-username>.github.io/paging-adventure"
```

2. Install `gh-pages`:

```bash
npm install --save-dev gh-pages
```

3. Add deploy scripts to `package.json`:

```json
"predeploy": "npm run build",
"deploy": "gh-pages -d build"
```

4. Deploy:

```bash
npm run deploy
```

---



## ❓ Troubleshooting

* **Dev server fails on start:** Delete `node_modules` and `package-lock.json`, run `npm install` again.
* **Tailwind styles not applied:** Ensure `postcss` & `tailwindcss` are installed and `index.css` imports `@tailwind` directives.
* **Gemini API errors:** Confirm `REACT_APP_GEMINI_API_KEY` is valid and CORS/server proxy is configured if required.

---
