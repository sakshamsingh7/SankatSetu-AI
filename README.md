# SankatSetu AI (संकटसेतु AI)
### Multimodal Crisis Triage, Action Planner & Verified Resource Bridge

Built for **PromptWars x NEXORA**, **SankatSetu AI** transforms messy, unstructured real-world emergency inputs—WhatsApp forwards, photographs, screenshots, and Hindi/English voice recordings—into structured triage intelligence, step-by-step safety action plans, verified official helplines, and shareable Situation Reports (SITREPs).

---

## 1. Quick Start (Windows 1-Click)
1. Extract `SankatSetu-AI.zip`.
2. Double-click **`run.bat`** — it automatically starts a local server on `http://localhost:8080` and opens the app in your default browser (enabling live microphone Voice SOS & GPS permissions).
3. Test any of the 4 built-in scenarios immediately in **Demo Mode**, or paste your **Google AI Studio Gemini API Key** (`AIza...`) in the top-right bar and click **Save** for live multimodal analysis.

---

## 2. Key Features
- **Multimodal Smart Input (Text + Image + Live Voice):**
  - Accepts unstructured English, Hindi (Devanagari), or Hinglish messages.
  - Supports drag-and-drop photo/screenshot uploads sent directly to **Gemini 2.5 Flash Vision**.
  - Built-in browser **Voice SOS Recorder** (`MediaRecorder` API) and audio file upload sent natively to **Gemini Multimodal Audio**.
- **Anti-Hallucination Fact vs. Risk Audit:**
  - Strictly separates **Confirmed Facts** (explicitly stated/visible in user input) from **AI-Assessed Risks** (`[AI-Assessed]`) and highlights **Missing Critical Details** so AI assumptions are never treated as confirmed facts.
- **Interactive Bilingual Action Planner (EN + हिंदी):**
  - Generates time-phased checklists (*Immediate 0–5 Mins*, *Short-Term 5–20 Mins*) plus scenario-specific **Safety Do's & Don'ts** with live completion tracking.
- **Verified Resource Connection (Zero Fabricated Numbers):**
  - Maps incidents to verified Indian Government national/state helplines (`112` ERSS, `108` Ambulance, `1077` DDMA Disaster Control, `1098` Childline, `1073` Road Accident) and generates one-click Google Maps searches for nearest hospitals, police stations, and shelters.
- **One-Click Shareable SITREP & Responder Co-Pilot:**
  - Exports structured English/Hindi reports for WhatsApp, clipboard, or `.txt` download, plus an interactive Gemini Co-Pilot for drafting local RWA/volunteer alerts.

---

## 3. Architecture (Zero-Backend Frontend)
```text
[Text / Photo / Voice SOS] ──▶ [Browser Client (HTML/CSS/JS)]
                                      │
                   ┌──────────────────┴──────────────────┐
                   ▼                                     ▼
   [Gemini 2.5 Flash REST API]              [Verified Helpline Registry]
   (Structured JSON Schema + Multimodal)    (112 / 108 / 1077 / 1098 / 1073)
                   │                                     │
                   └──────────────────┬──────────────────┘
                                      ▼
         [Fact vs. Risk Audit | Bilingual Checklist | WhatsApp SITREP]
```

---

## 4. Deploy to GitHub Pages
1. Push the `SankatSetu-AI` folder to a public GitHub repository.
2. Open **Settings → Pages**, select **Deploy from a branch** (`main` / `/root`), and save to get a live shareable demo URL.
