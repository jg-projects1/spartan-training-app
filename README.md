# Spartan Hybrid Training App

Your personal 5-day hybrid training app built with React + Vite. Deploys to Vercel as a PWA — add it to your phone home screen for a native app experience.

---

## Deploy to Vercel (10 minutes, free)

### Step 1 — Put the code on GitHub

1. Go to [github.com](https://github.com) and create a free account if you don't have one
2. Click **New repository** (the + icon top right)
3. Name it `spartan-training-app`, set to **Private**, click **Create repository**
4. On your computer, open a terminal in this folder and run:

```bash
git init
git add .
git commit -m "Initial Spartan app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/spartan-training-app.git
git push -u origin main
```

(Replace `YOUR_USERNAME` with your GitHub username)

### Step 2 — Connect to Vercel

1. Go to [vercel.com](https://vercel.com) and sign up with your GitHub account (free)
2. Click **Add New → Project**
3. Find and import `spartan-training-app` from your GitHub repos
4. In the **Environment Variables** section, add:
   - Name: `VITE_ANTHROPIC_API_KEY`
   - Value: your Anthropic API key (get one at [console.anthropic.com](https://console.anthropic.com))
5. Click **Deploy**

Vercel builds and deploys automatically. You'll get a URL like `spartan-training-app.vercel.app`.

> **Note on the API key:** The AI session generation calls the Anthropic API directly from the browser. You'll need an API key — costs are minimal (a few pence per session generated). If you'd rather not use the API, the app works perfectly with the built-in default sessions for all 5 days.

### Step 3 — Add to your phone home screen

**iPhone (Safari):**
1. Open your Vercel URL in Safari
2. Tap the Share button (box with arrow)
3. Scroll down and tap **Add to Home Screen**
4. Tap **Add**

**Android (Chrome):**
1. Open your Vercel URL in Chrome
2. Tap the three-dot menu
3. Tap **Add to Home Screen** or **Install app**
4. Tap **Install**

The app will appear on your home screen with the Spartan icon and open fullscreen like a native app.

---

## Run locally (optional)

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`

---

## What's in the app

- **Week view** — 5-day program (Mon upper strength, Tue Spartan conditioning, Wed lower strength, Thu run day, Fri mobility & pilates)
- **AI session generation** — Claude writes a fresh session for any day based on your exact equipment
- **Run plan** — 16-week progression from 8km to 18km long run, structured for Spartan 21k prep
- **Exercise library** — 18 exercises across strength, Spartan, unconventional, mobility, pilates, and running categories
- **Training log** — Log sessions and track weekly volume

## Your equipment (baked into every AI prompt)

- Barbell + bumper plates: 2×5kg, 2×10kg, 2×15kg, 2×20kg, 2×25kg (max 100kg)
- Adjustable dumbbells (up to ~7kg each)
- 18kg box with handles (kettlebell substitute)
- Resistance bands
- Pull-up bar
- Platform (for split squats, step-ups, calf raises)
- Yoga mat

---

## Updating the app

Any push to your `main` branch on GitHub automatically redeploys on Vercel. To add exercises, change sessions, or update the run plan — edit `src/data.js` and push.
