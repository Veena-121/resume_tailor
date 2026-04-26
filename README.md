
AI-powered resume tailoring. Paste your resume + a job description and get:

1. **ATS Score** — 0-100 match score with section breakdowns and keyword gap analysis
2. **Change Annotations** — every line marked keep / improve / remove / add with specific rewrites
3. **Tailored Resume** — fully rewritten resume optimized for the role

Built with React + Groq API (llama-3.3-70b-versatile). Runs entirely in the browser — no backend needed.

## Setup

```bash
# 1. Clone and install
npm install

# 2. Get a free Groq API key at https://console.groq.com

# 3. Run
npm start
```

The API key is entered in the UI — it's never stored or sent anywhere except directly to Groq's API from your browser.

## File structure

```
resume-tailor/
├── public/
│   └── index.html
├── src/
│   ├── styles/
│   │   └── globals.css          # Design tokens, dark theme, IBM Plex fonts
│   ├── utils/
│   │   └── groq.js              # All Groq API calls (score, annotate, tailor)
│   ├── hooks/
│   │   └── useResumeAnalysis.js # 3-step pipeline state management
│   ├── pages/
│   │   ├── InputPage.jsx        # Resume + JD input form
│   │   ├── InputPage.module.css
│   │   ├── LoadingPage.jsx      # Animated 3-step progress tracker
│   │   ├── LoadingPage.module.css
│   │   ├── ResultsPage.jsx      # Tabbed results (score / changes / tailored)
│   │   └── ResultsPage.module.css
│   ├── components/
│   │   ├── ScoreCard.jsx        # ATS score ring, section bars, keywords
│   │   ├── ScoreCard.module.css
│   │   ├── AnnotationsPanel.jsx # Line-by-line diff with expand/collapse
│   │   ├── AnnotationsPanel.module.css
│   │   ├── TailoredResume.jsx   # Final resume with copy/download
│   │   └── TailoredResume.module.css
│   ├── App.jsx                  # Root — routes between pages
│   └── index.js                 # React entry point
├── .env.example
├── package.json
└── README.md
```

## How it works

Three sequential Groq API calls:

1. `scoreResume()` — Extracts keywords, scores ATS match, identifies strengths/gaps
2. `analyzeChanges()` — Annotates each resume line with status + specific suggestions  
3. `tailorResume()` — Rewrites the full resume incorporating all improvements

Model: `llama-3.3-70b-versatile` — fast, accurate, strong instruction following.
