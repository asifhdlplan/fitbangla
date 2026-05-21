# 🌿 FitBangla — Healthy Living Tracker

A premium, modern weight-loss tracking web app focused on **Bangladeshi healthy lifestyle and food habits**. Everything is stored locally in your browser — no backend, no database.

![FitBangla](https://img.shields.io/badge/React-18-61dafb) ![Tailwind](https://img.shields.io/badge/Tailwind-3-06b6d4) ![Vite](https://img.shields.io/badge/Vite-5-646cff)

## ✨ Features

- 📅 **Interactive calendar** — click any date to log your day
- ✅ **Customizable habit checklist** (water, steps, sleep, no junk, exercise, etc.)
- 🍚 **Bangladeshi food library** with calories, benefits & Bangla names
- 💧 Water, 👟 steps, ⚖️ weight, 😴 sleep & 🍕 cheat meal trackers
- 😊 Mood + motivation slider + journal
- 📊 **Analytics page** with charts (Recharts): completion, weight, water, steps, sleep, top foods
- 🧮 BMI calculator with category
- 🔥 Streak system, achievement badges & weekly challenges
- 💬 Daily motivational quotes & tips
- 🌗 **Dark / Light mode**
- 📱 Fully responsive (mobile-first, glassmorphism UI)
- 🎬 Smooth Framer Motion animations & gradient accents
- 📄 Export progress as **PDF** (via browser print-to-PDF)
- 🚀 First-time **onboarding flow**

## 🛠️ Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS** (custom gradients, glassmorphism, dark mode)
- **Framer Motion** for animations
- **Recharts** for charts
- **Lucide React** for icons
- **localStorage** hooks for persistent state

## 🚀 Getting Started

```bash
cd fit-bangla
npm install
npm run dev
```

Open <http://localhost:5173>.

```bash
npm run build    # production build to /dist
npm run preview  # preview the production build
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Calendar.jsx        # Interactive month calendar
│   ├── DayModal.jsx        # Daily tracking modal
│   ├── ProgressRing.jsx    # Animated SVG ring
│   ├── Sidebar.jsx         # Glass sidebar with nav
│   └── Topbar.jsx          # Top bar with theme/search
├── pages/
│   ├── Dashboard.jsx       # Home overview
│   ├── Analytics.jsx       # Charts + BMI
│   ├── Foods.jsx           # Food recommendations
│   ├── Settings.jsx        # Profile, habits, data
│   └── Onboarding.jsx      # First-time welcome
├── data/
│   ├── foods.js            # Bangladeshi foods DB
│   └── content.js          # Habits, quotes, badges, etc.
├── hooks/
│   ├── useLocalStorage.js
│   └── useTheme.js
├── utils.js
├── App.jsx
└── main.jsx
```

## 💾 Data Storage

All user data lives in `localStorage` under these keys:
- `fb_profile` — name, age, height, weights, reminder
- `fb_habits` — your custom habit list
- `fb_logs` — daily entries (habits, foods, water, steps, weight, notes, etc.)
- `fb_theme` — light or dark

Clearing browser data will reset everything.

## 📜 License

MIT — Made with 💚 in Bangladesh.
