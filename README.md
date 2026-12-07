# MarketMate AI

**Smart Marketing Assistant for Small Businesses** — an interactive, monochrome Executive Growth workspace built with Golden Ratio ($\phi = 1.618$) layout proportions and `localStorage` persistence.

**Live Demo:** https://marketmate-ai-rose.vercel.app/

---

## Problem Statement

Local shops, cafés, restaurants, and home businesses lack agency budgets and dedicated marketing expertise to promote products, understand local customer groups, and run consistent weekly campaigns. Existing enterprise suites are expensive and packed with jargon.

## Solution

**MarketMate AI** gives non-technical small business owners one plain-English workspace to manage their shop profile, generate platform-ready posts and counter offers with the Google Gemini API (with instant deterministic fallback so demos never break), understand customer segments, and track a 7-day execution checklist. It ships pre-loaded with **Brew & Bloom Café** demo data so every screen works immediately.

---

## 6 Pages & Routes

| Route | Page | Key Capabilities |
| :--- | :--- | :--- |
| `/` | **Landing & Auth** | Hero preview (`1.618:1`), 4-card Features grid, 3-step How It Works, Competitor Comparison table, Pricing tiers (`Starter Free` vs `Growth Pro ₹299/mo`), Sign Up / Login modal, and one-click **Try Live Demo**. |
| `/dashboard` | **Dashboard** | 4 KPI cards (`Total Reach`, `Clicks`, `Conversions`, `Est. ROI`), `61.8%` Recharts bar+line engagement chart (`7 Days` / `30 Days`), and `38.2%` **AI Improvement Suggestions** with refreshable recommendations. |
| `/profile` | **Business Profile** | `61.8%` editable Business Details form (`Name`, `Category`, `Location`, `Brand Voice`) synced across the app + `38.2%` Products & Menu manager (`Add` / `Delete`) synced to Content Studio. |
| `/studio` | **AI Content Studio** | `38.2%` Campaign Settings (synced Product dropdown, `Instagram` / `WhatsApp` / `Facebook` pills, Content Type) + `61.8%` editable Caption/hashtags and Recommended Discount Offer powered by Google Gemini API with safe fallback. |
| `/segments` | **Customer Segments** | Refreshable AI customer personas (`College Students`, `Remote Workers`, `Local Families`) with tags and suggested offers, plus a horizontal monochrome **Audience Share by Channel** chart. |
| `/planner` | **Campaign Planner** | **Generate New Campaign** action, dynamic progress banner (`3 of 5 steps completed`), and interactive 7-day checklist table with strikethrough, status pills, and `localStorage` persistence. |

---

## Tech Stack

- **Frontend:** React 19, Vite 6, Tailwind CSS v4
- **Icons & Charts:** Lucide React, Recharts
- **AI Copy Generation:** Google Gemini API (`@google/genai`, `gemini-3-flash-preview`) with safe `demoData.js` fallback
- **Persistence:** Browser `localStorage` (`marketmate_ai_state_v1`) + **Reset Demo Data**
- **Testing:** Vitest, jsdom, React Testing Library, Jest DOM
- **Hosting:** Vercel (`vercel.json` SPA rewrites)

---

## Setup & Commands

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Optional — Enable live Google Gemini copy generation:**
   Copy `.env.example` to `.env` and set your API key:
   ```env
   VITE_GEMINI_API_KEY=your_key_here
   ```
   *(If `VITE_GEMINI_API_KEY` is omitted or unreachable, MarketMate AI cleanly falls back to built-in templates in `src/data/demoData.js`.)*

3. **Run local development server:**
   ```bash
   npm run dev
   ```

4. **Run automated tests:**
   ```bash
   npm test
   ```

5. **Create production build:**
   ```bash
   npm run build
   ```
