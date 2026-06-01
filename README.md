# 💪 PowerX Gym — AI-Powered Fitness Website

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white&style=flat-square" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white&style=flat-square" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-3-38BDF8?logo=tailwindcss&logoColor=white&style=flat-square" />
  <img alt="Framer Motion" src="https://img.shields.io/badge/Framer_Motion-11-EF0082?logo=framer&logoColor=white&style=flat-square" />
  <img alt="Groq AI" src="https://img.shields.io/badge/Groq_AI-LLaMA_3.3-FF4500?style=flat-square" />
  <img alt="Vercel" src="https://img.shields.io/badge/Deployed-Vercel-000000?logo=vercel&logoColor=white&style=flat-square" />
  <img alt="License" src="https://img.shields.io/badge/license-MIT-green?style=flat-square" />
</p>

A production-ready **AI-powered gym website** built with React 18 + Tailwind CSS, featuring real AI tools (workout planner, diet planner, BMI calculator, chatbot) powered by Groq's LLaMA 3.3 with OpenRouter fallback — deployed on Vercel with a secure API proxy.

🔗 **Live Demo:** [powerx-gym.vercel.app](https://powerx-gym.vercel.app)

---

## ✨ Features

### 🤖 AI-Powered Tools (6 tools in one floating drawer)
- **AI Chat Coach** — real-time fitness & diet Q&A powered by LLaMA 3.3
- **Workout Planner** — generates personalized day-wise workout plans with PDF export
- **Workout Timer** — HIIT/Tabata/Strength interval timer with Web Audio API beeps
- **Calorie Calculator** — daily calorie & macro targets based on user stats
- **BMI Calculator** — BMI with category, health tips and visual indicator
- **Indian Diet Planner** — 7-day Indian meal plans with PDF download

### 🎨 UI/UX
- Dark theme with cyan/violet gradient palette
- Smooth scroll animations using shared `IntersectionObserver` (performance optimized)
- Animated counter numbers on scroll (Hero + About sections)
- Infinite marquee testimonials carousel
- Mobile-first responsive design with custom `xs` breakpoint
- Framer Motion page transitions and micro-animations
- Loading skeleton on AI tool switch

### 📄 PDF Export
- Branded PDF generation using `jsPDF`
- Workout Plan PDF — day-wise plan with exercise bullets, weekly tips, PowerX branding
- Diet Plan PDF — 7-day meal plan with calorie/protein summaries

### 🔒 Security
- API keys never exposed to browser in production
- Vercel Edge Function (`/api/chat`) proxies all AI calls server-side
- AI fallback chain: Groq → 4 OpenRouter free models (resilient, zero downtime)

---

## 📦 Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite 5, Tailwind CSS 3, Framer Motion 11 |
| AI Integration | Groq API (LLaMA 3.3 70B), OpenRouter (DeepSeek, Gemma, Mistral) |
| PDF Generation | jsPDF 4 |
| Icons | Lucide React |
| Deployment | Vercel (Edge Functions for API proxy) |

---

## 📁 Project Structure

```
powerx_gym/
├── api/
│   └── chat.js                    → Vercel Edge Function — secure AI proxy
├── public/
│   └── favicon.svg                → PX branded favicon
└── src/
    ├── components/
    │   ├── ai/
    │   │   ├── ChatBot.jsx         → AI chat with markdown rendering
    │   │   ├── WorkoutGenerator.jsx → AI workout plan + PDF export
    │   │   ├── WorkoutTimer.jsx    → HIIT/Tabata interval timer
    │   │   ├── CalorieCalculator.jsx
    │   │   ├── BMICalculator.jsx
    │   │   └── DietPlanner.jsx     → Indian diet plan + PDF export
    │   ├── layout/
    │   │   ├── Navbar.jsx          → Responsive navbar with mobile drawer
    │   │   └── Footer.jsx          → Premium footer with social links
    │   ├── sections/
    │   │   ├── Hero.jsx            → Animated hero with word cycling
    │   │   ├── About.jsx           → Stats with scroll-triggered counters
    │   │   ├── Programs.jsx
    │   │   ├── ClassSchedule.jsx
    │   │   ├── Trainers.jsx        → Themed trainer cards
    │   │   ├── Pricing.jsx
    │   │   ├── Testimonials.jsx    → Infinite marquee carousel
    │   │   └── Contact.jsx         → Contact form with spinner feedback
    │   └── ui/
    │       ├── AIDrawerFAB.jsx     → Floating AI coach button + tool panel
    │       └── SectionHeader.jsx
    ├── hooks/
    │   ├── useAIChat.js            → AI call hook (Groq + OpenRouter fallback)
    │   ├── useScrollAnimation.js  → Shared IntersectionObserver context
    │   └── useCountUp.js           → Animated number counter hook
    └── utils/
        └── generatePDF.js          → jsPDF branded PDF generator
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Groq API key (free) — [console.groq.com](https://console.groq.com)
- OpenRouter API key (free) — [openrouter.ai](https://openrouter.ai)

### 1. Clone the repo

```bash
git clone https://github.com/kaifmulla3335/powerx-gym.git
cd powerx-gym
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

```env
VITE_GROQ_API_KEY=gsk_your_groq_key_here
VITE_OPENROUTER_API_KEY=sk-or-v1_your_openrouter_key_here
```

### 4. Run locally

```bash
npm run dev
```

Runs at: `http://localhost:5173`

---

## 🔌 AI Architecture

```
User sends message
        ↓
IS_PROD check
   ↓           ↓
Local Dev    Production
   ↓           ↓
Direct API   /api/chat (Vercel Edge)
             ↓
         Groq LLaMA 3.3 70B
             ↓ (if fails)
         DeepSeek R1 (OpenRouter)
             ↓ (if fails)
         DeepSeek Chat (OpenRouter)
             ↓ (if fails)
         Gemma 3 27B (OpenRouter)
             ↓ (if fails)
         Mistral 7B (OpenRouter)
```

---

## 🌐 Deployment — Vercel

1. Push to GitHub
2. Import repo in [vercel.com](https://vercel.com)
3. Add Environment Variables (no `VITE_` prefix — server-side):

| Key | Value |
|-----|-------|
| `GROQ_API_KEY` | `gsk_...` |
| `OPENROUTER_API_KEY` | `sk-or-v1_...` |

4. Deploy — live in ~2 minutes

---

## 🔑 Key Technical Decisions

| Decision | Why |
|---|---|
| Vercel Edge Function for AI | API keys never reach the browser in production |
| Shared IntersectionObserver | One observer for all sections vs 8+ separate observers — better scroll performance |
| AI fallback chain | Zero downtime even if Groq rate limits — 4 fallback models |
| jsPDF over html2canvas | Lighter, faster, no screenshot flicker on mobile |
| `createElement` in `.js` hook | JSX not valid in `.js` files — avoids Vite parse errors |

---

## 📄 License

MIT © [Mohammadkaif Mulla](https://github.com/kaifmulla3335)
