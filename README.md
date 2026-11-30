# AI MANTRA — Your Personal AI Cooking Assistant 🍳

> Turn what you have in your kitchen into delicious meals with Google Gemini, smart step timers, hands-free multilingual spoken guidance, and an animated cooking bowl.

---

## 🌟 Highlights & Features

1. **Smart Ingredient Input**:
   - **Manual entry**: Quick chips with automatic trimming, deduplication, and suggestions.
   - **Voice dictation**: Web Speech Recognition in English, Telugu, and Hindi.
   - **Camera / Gallery Scanner**: Mobile camera capture or photo upload with client-side image compression and Google Gemini multimodal ingredient detection.

2. **Personalized Recipes Powered by Google Gemini**:
   - Generates 3–4 tailored recipes with preparation time, cooking time, servings, difficulty, and ingredient breakdown.
   - Exact quantities and units scaled for your desired servings.
   - Ordered step-by-step cooking instructions with realistic durations (seconds) and heat levels.
   - Clearly distinguishes between ingredients in your pantry vs. missing items.
   - Seamless **Demo Mode** fallback when `GEMINI_API_KEY` is not provided.

3. **Accurate Timestamp-Based Cooking Timer**:
   - Each individual step has its own precise duration countdown.
   - Built on real timestamps (`Date.now()`) to maintain accuracy even when tabs are throttled or backgrounded.
   - Recalculates remaining time on window `visibilitychange`.
   - Prevents duplicate completion alerts and audio announcements.
   - Supports zero-duration and untimed manual steps (e.g., chopping, garnishing, tasting).

4. **Animated SVG Cooking Bowl**:
   - Beautiful, custom SVG ceramic bowl with smooth liquid filling from 0% to 100% as the step progresses.
   - Real-time percentage, countdown, steam animations, and bubbling simmer effects.
   - Pauses and resumes in real time with the timer.
   - Respects user accessibility preferences (`prefers-reduced-motion`).

5. **Multilingual Hands-Free Spoken Guidance**:
   - Full native instructions in **English**, **Telugu (తెలుగు)**, and **Hindi (हिंदी)**.
   - Voice assistant speaks instructions on start and announces step completions.
   - Hands-free voice commands: *"Repeat"*, *"Pause"*, *"Resume"*, *"Next step"*, *"Previous step"*, *"Stop cooking"*.

7. **Community Ratings & Reviews**:
   - 1–5 star rating system and written reviews for recipes.
   - Server-side aggregate calculations (average rating and total count).
   - Edit and delete permissions for the author's own reviews using device-based identity.
   - Clear distinction between verified cook reviews and demo seed data.
   - Validation & duplicate submission prevention.

8. **Community Favorites (Bayesian Recommendations)**:
   - "Top Rated by Home Cooks" section on the Home screen.
   - Weighted Bayesian ranking formula ensures recipes with single 5-star ratings don't outrank proven favorites.
   - Sortable by **Top Rated**, **Most Reviewed**, and **Recently Added**.

9. **Structured Offline Cooking (IndexedDB Vault & PWA)**:
   - Bookmark any recipe to save it locally into browser **IndexedDB**.
   - Stores complete ingredient lists, scaled quantities, instructions, and individual step timers.
   - Guided cooking mode, step progression, and timers run **100% offline without internet**.
   - Offline banner and graceful network status detection.
   - Service Worker (`sw.js`) caches the application shell.

---


## 🏗️ Architecture & Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, TypeScript, Vite, Tailwind CSS, Lucide Icons, Canvas Confetti |
| **Backend** | Node.js (v24), Express, TypeScript, `@google/genai` (official SDK), Zod, Multer |
| **AI Models** | `gemini-3.8-flash` (Interactions API & Multimodal Vision) |
| **Mobile** | Capacitor (`@capacitor/core`, `@capacitor/cli`, `@capacitor/camera`) |

---

## 🚀 Quick Start Guide (Windows)

### 1. Prerequisites
- **Node.js**: v18+ (tested on Node v24)
- **PowerShell / Terminal**: Note that on Windows PowerShell, run `npm.cmd` if your system execution policy restricts `.ps1` scripts.

### 2. Configure Backend Environment
1. In the `backend` folder, duplicate `.env.example` to `.env`:
   ```powershell
   Copy-Item backend\.env.example backend\.env
   ```
2. Open `backend\.env` and paste your Google Gemini API key:
   ```env
   PORT=5000
   GEMINI_API_KEY=AIzaSy...your_actual_key_here
   CORS_ORIGIN=http://localhost:5173
   ```
   > 💡 **Tip:** If you do not have a Gemini API key yet, the app will automatically run in **Demo Mode** with realistic recipes and full cooking guidance! You can get a free key anytime at [Google AI Studio](https://aistudio.google.com/).

### 3. Run Development Servers

Open two terminals or run them concurrently:

**Terminal 1 — Backend:**
```powershell
cd backend
npm.cmd run dev
```
*Backend runs on: `http://localhost:5000`*

**Terminal 2 — Frontend:**
```powershell
cd frontend
npm.cmd run dev
```
*Frontend runs on: `http://localhost:5173`*

---

## 📱 Android App Setup (Capacitor)

The web application is configured for Capacitor with App ID `com.aimantra.cooking`.

### Prerequisites for Android Native Builds:
1. **Java Development Kit (JDK 17 or 21)**
   - Download and install JDK from [Oracle](https://www.oracle.com/java/technologies/downloads/) or [Adoptium Temurin](https://adoptium.net/).
   - Set environment variable `JAVA_HOME` pointing to your JDK directory (e.g. `C:\Program Files\Java\jdk-21`).
2. **Android Studio & Android SDK**
   - Download and install [Android Studio](https://developer.android.com/studio).
   - In Android Studio SDK Manager, install:
     - Android SDK Platform (API 34 or 35)
     - Android SDK Build-Tools
     - Android SDK Command-line Tools
   - Set `ANDROID_HOME` to `C:\Users\<YourUsername>\AppData\Local\Android\Sdk`.

### Build Android Package:
```powershell
cd frontend
npm.cmd run build
npx.cmd cap add android
npx.cmd cap sync
npx.cmd cap open android
```
In Android Studio:
1. Select **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
2. The generated debug APK will be located at:
   `frontend/android/app/build/outputs/apk/debug/app-debug.apk`

---

## 🧪 Testing Checklist

- [x] **Manual Ingredients Entry**: Enter comma-separated items, add chips, remove chips, edit pantry.
- [x] **Voice Dictation**: Tap mic icon, speak ingredients, review detected chips.
- [x] **Camera & Gallery Scanner**: Take photo or upload image, test client-side compression, Gemini ingredient identification.
- [x] **Demo Mode Safeguard**: Test with and without `GEMINI_API_KEY`; verify fallback recipes.
- [x] **Recipe Details & Servings Scaling**: Increase/decrease servings and verify ingredient quantities scale proportionally.
- [x] **Interactive Ingredient Checklist**: Tap to check off ingredients during kitchen prep.
- [x] **Accurate Cooking Timer**: Test start, pause, resume, restart, and tab backgrounding (`visibilitychange`).
- [x] **Animated Cooking Bowl**: Verify fluid fill (0% → 100%), steam rising, bubbling liquid, and pause badge.
- [x] **Multilingual Voice Guidance**: Switch between English, Telugu, and Hindi; verify translated instructions and announcements.
- [x] **Hands-Free Voice Commands**: Speak "Next", "Repeat", "Pause", "Resume".
- [x] **Cooking Completion**: Verify celebratory confetti, recipe recap, and celebratory audio.
- [x] **Responsive Mobile Layout**: Tested on phone, tablet, and desktop viewports.

---

## 🔒 Security Best Practices
- The `GEMINI_API_KEY` is exclusively managed on the backend server.
- The client app communicates via `/api/recipes/generate` and `/api/ingredients/analyze-image`.
- `.env` files are ignored by git and never committed to version control.
- Image uploads are validated for MIME type and file size (<10MB).
