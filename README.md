# Voice Recognition System - AI Internship Portfolio Website

[![Web Speech API](https://img.shields.io/badge/Web_Speech_API-Enabled-blue.svg)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
[![Python Backend](https://img.shields.io/badge/Python-3.8+-yellow.svg)](https://www.python.org/)
[![Flask Server](https://img.shields.io/badge/Flask-Framework-purple.svg)](https://flask.palletsprojects.com/)
[![Aesthetic Layout](https://img.shields.io/badge/Design-Glassmorphism-pink.svg)](#)

A modern, high-end, responsive single-page portfolio website for the **Voice Recognition System** (AI Internship Project). This website acts as a premium interactive presentation of speech signal processing technologies, featuring a **Live Speech-to-Text Sandbox** running directly in the client browser.

---

## 🌟 Key Features

1.  **Immersive Hero Interface**: Sleek dark space theme with blue/purple gradients, a rotating orbit system displaying NLP/ASR tags, and an active typing animation detailing key operations.
2.  **Live Voice Demo Console**:
    *   Integrates browser-native **Web Speech API** (`window.SpeechRecognition`) for instant, microphone-based transcription.
    *   **Fallback Simulation Mode**: Clickable prompt templates to simulate spoken text parsing in unsupported browsers or environments where microphone permissions are denied.
3.  **Canvas-Based Wave Animations**: An organic, Siri/Google Assistant-style helper wave rendering procedural sine curves in real-time. The wave speeds up and increases in amplitude while recording or processing speech.
4.  **Simulated IoT/Dashboard Actions**: An execution module that responds to specific keywords. Speak or click:
    *   *"turn on lights"* / *"turn off lights"* (toggles Smart Light widget status).
    *   *"play music"* / *"pause music"* (toggles Multimedia Streaming widget state).
    *   *"set temperature to 75"* (modifies thermostat heat dial gauges).
    *   *"show status"* (dumps mock diagnostic logs checking hardware noise levels).
    *   *"open dashboard"* (smooth scrolls the screen to the Statistics section).
5.  **Interactive Performance Charts**: Uses **Chart.js** to render gradient-filled, responsive training curves comparing Model accuracy metrics across epochs.
6.  **Animated Statistics**: Numbers (e.g. 98.2% Accuracy, 150ms Latency) count up dynamically from 0 when scrolled into view.
7.  **Responsive Grid Layouts**: Fluid glassmorphic UI card designs that adapt smoothly across mobile devices, tablets, and full-resolution desktop monitors.
8.  **Complete Full-Stack Structure**: Includes a mock Flask Python server script (`server.py`) serving static pages and exposing REST API endpoints to process transcript logs or incoming audio payloads.

---

## 📁 File Structure

```
voice-recognition-system/
├── index.html       # Primary layout, SEO tags, Lucide-styled SVG icons, and CDN links
├── style.css        # Premium stylesheets (glassmorphism variables, dark-mode gradients, keyframe animations)
├── app.js           # Client-side routing, speech listeners, canvas waveforms, accordions, and charts
├── server.py        # Python Flask backend serving static files & parsing JSON command payloads
└── README.md        # Documentation and deployment manual (this file)
```

---

## 🚀 Local Deployment Instructions

You can run this project in two ways: **Static Mode (Frontend-only)** or **Full-Stack Mode (Python/Flask backend)**.

### Option A: Static Mode (Frontend Only - Recommended for Quick Demos)
Since the Live Demo uses the Web Speech API directly in the browser, you do not *need* a running server to show the voice features.
1.  Navigate to the project directory: `voice-recognition-system/`
2.  Double-click `index.html` to open it inside a modern web browser (Google Chrome, Microsoft Edge, or Safari are recommended for microphone recognition).
3.  Alternatively, serve it using Python's built-in HTTP server:
    ```bash
    python -m http.server 8000
    ```
    Open `http://localhost:8000` in your browser.

### Option B: Full-Stack Mode (With Flask Backend)
Use this option to showcase integration with a Python backend service, simulating signal processing pipelines.
1.  Ensure Python 3.8+ is installed on your computer.
2.  Install Flask using pip:
    ```bash
    pip install Flask
    ```
3.  Start the backend microservice:
    ```bash
    python server.py
    ```
4.  Open your browser and navigate to the address:
    ```
    http://127.0.0.1:5000
    ```

---

## 📡 Deployment & Hosting

### Deploying the Static Site (Free)
You can deploy the static site files (`index.html`, `style.css`, `app.js`) to various free cloud providers:
*   **Netlify**: Simply drag and drop the `voice-recognition-system` directory to the Netlify Drop dashboard.
*   **Vercel**: Deploy using the Vercel CLI: `vercel` (after running `npm i -g vercel`).
*   **GitHub Pages**: Push this code repository to GitHub, go to **Settings** > **Pages**, and select the `main` branch to host it immediately.

### Deploying the Python Flask Server
To host the full-stack system with `server.py` running, you can use:
*   **Render** / **Railway**: Connect your GitHub repository, configure the project type as Python, and set the start command as `python server.py`.
*   **Heroku**: Create a `Procfile` containing `web: python server.py` and deploy using Git.

---

## 💡 How to Customize Command Keywords
To add, modify, or delete command keywords:
1.  **Frontend Controls**: Open [app.js](file:///app.js) and locate the `processSpeechResult` function. You can expand the `if-else` blocks to look for new word tokens and trigger corresponding widget updates.
2.  **Backend Controls**: Open [server.py](file:///server.py) and modify the `INTENTS_LOOKUP` dictionary. It uses regex pattern mappings that automatically match transcript intents.
