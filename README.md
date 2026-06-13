# SAGE — Socratic AI Study Companion

> **"Understand, don't just recall."**

SAGE is a Socratic AI study companion powered by Gemini that helps students discover understanding before exams through voice-based Socratic dialogue — never telling them the answer, always helping them find it themselves.
** Live Demo : https://dist-two-zeta-27.vercel.app/ **
---

## Tech Stack

- **Frontend**: React 18 (Vite)
- **AI**: Gemini 1.5 Flash via `@google/generative-ai` SDK
- **Voice**: Web Speech API (`SpeechRecognition` + `SpeechSynthesis` — native, zero-dependency)
- **Styling**: Pure CSS (no Tailwind, using "Eternal Stoic" custom design system tokens)
- **State**: React `useState` + `useRef` (zero external state library)
- **Storage**: `sessionStorage` (active session tracking) + `localStorage` (spaced repetition calendar schedule)

---

## Getting Started

Follow these steps to set up and run the SAGE application locally:

### 1. Copy Environment File
Duplicate the `.env.example` file to create your active `.env` configuration:
```bash
cp .env.example .env
```

### 2. Configure Gemini API Key
Obtain your Gemini API Key from [Google AI Studio](https://aistudio.google.com/app/apikey).
Open `.env` and paste your key:
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

*Note: If no API key is specified, SAGE will automatically fall back to **Mock Mode**, allowing you to test page flows, voice capabilities, and summary generation locally without an API connection.*

### 3. Install Dependencies
Run the package installation command:
```bash
npm install
```

### 4. Run Development Server
Launch the local dev server:
```bash
npm run dev
```

Open your browser and navigate to the local server port displayed in the console (usually `http://localhost:3000`).

---

## Pedagogy — The Five-Stage Socratic Arc

SAGE guides the student through five distinct phases of learning without announcing the active phase:

1. **STAGE 1 — ELICIT**: Presents a diagnostic scenario involving Zara (a curious 14-year-old student) who needs help. This invites the user to apply their knowledge, revealing their initial mental model.
2. **STAGE 2 — DESTABILIZE**: Zara asks questions to highlight contradictions in the student's model, creating productive confusion.
3. **STAGE 3 — BRIDGE**: Zara provides a visceral everyday analogy to clarify the underlying concept.
4. **STAGE 4 — BUILD**: The student is prompted to reconstruct and explain the concept in their own terms.
5. **STAGE 5 — STRESS TEST**: Introduces edge cases to solidify the student's new model.

---

## Accessibility & Voice

- **Voice Controls**: Users can toggle voice input (SpeechRecognition) and voice playback (SpeechSynthesis) in the sidebar.
- **Interim Speech Feedback**: Active transcription is displayed dynamically beneath the input field.
- **Animations**: Visual elements scale back dynamically if the user has `prefers-reduced-motion` enabled in system accessibility settings.
- **Focus Rings**: All interactive controls have clear, gold-ringed keyboard focus overrides.
