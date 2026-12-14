# 🎯 InterviewAI: AI Interview Preparation Assistant

A full-stack **MERN + Generative AI** app that helps you prepare for job interviews. Paste a job description, upload your resume, and get a **personalized interview plan** from Google Gemini: likely questions with model answers, your skill gaps, a match score and a day-by-day preparation roadmap. You can also download an **AI-tailored resume as a PDF** and practice out loud with a **voice interview assistant**.

---

## ✨ Features

### 📋 AI Interview Report
Give it a **job description** plus your **resume (PDF)** and/or a short **self-description**, and it generates:

| Section | What you get |
|---------|--------------|
| 🎯 **Match score** | 0–100 score for how well your profile fits the role |
| 💻 **Technical questions** | Likely questions, **why the interviewer asks them**, and **how to answer** |
| 🗣️ **Behavioral questions** | The same breakdown for behavioral rounds |
| ⚠️ **Skill gaps** | Missing skills, each rated **low, medium or high** severity |
| 🗺️ **Preparation roadmap** | A **day-by-day plan** with a focus area and tasks for each day |

### 📄 AI Resume Generator
Generates a **resume tailored to the job description**: ATS-friendly, 1–2 pages, written to sound natural. It's rendered to a **downloadable PDF** with Puppeteer.

### 🎙️ Voice Interview Assistant
Practice a real-time **voice conversation** with an AI interviewer powered by [Vapi](https://vapi.ai). Each session's transcript, start and end time and duration are **saved to your history**.

### 🔐 Authentication and Dashboard
- Register, log in and log out with **JWT stored in an HTTP-only cookie**
- Logged-out tokens are **blacklisted**
- **Protected routes** on the frontend
- A dashboard listing all your past interview plans

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 19, Vite, React Router 7, Sass, Axios |
| **Voice AI** | Vapi Web SDK (`@vapi-ai/web`) |
| **Backend** | Node.js, Express 5 |
| **Database** | MongoDB with Mongoose |
| **Generative AI** | Google Gemini (`@google/genai`, `gemini-3-flash-preview`) with **structured JSON output** from Zod schemas |
| **PDF** | `pdf-parse` (reads uploaded resumes), Puppeteer (creates the resume PDF) |
| **Auth** | JSON Web Tokens, bcryptjs, cookie-parser |
| **Uploads** | Multer (in memory, 3 MB limit) |

---

## 🧠 How It Works

```text
            ┌───────────────────────────┐
            │  Job description          │
User ──────▶│  Resume PDF (pdf-parse)   │──▶ Gemini (structured output, Zod schema)
            │  Self-description         │              │
            └───────────────────────────┘              ▼
                                         Match score · Questions · Skill gaps · Roadmap
                                                        │
                                                        ▼
                                               Saved to MongoDB
                                                        │
                       "Download Resume" ──▶ Gemini writes HTML ──▶ Puppeteer ──▶ PDF
```

Gemini's responses follow a **Zod schema** (converted to JSON Schema), so the output always comes back as valid JSON in a fixed structure.

---

## 📂 Project Structure

```text
InterviewAI/
├── Backend/
│   ├── server.js                         # Loads env, connects to the DB, starts on port 3000
│   └── src/
│       ├── app.js                        # Express app, CORS, routes
│       ├── config/database.js            # MongoDB connection
│       ├── controllers/                  # auth, interview, voice
│       ├── middlewares/
│       │   ├── auth.middleware.js        # JWT cookie check + blacklist
│       │   └── file.middleware.js        # Multer upload (3 MB)
│       ├── models/                       # user, interviewReport, blacklist, voiceAssistantHistory
│       ├── routes/                       # /api/auth, /api/interview, /api/voice
│       └── services/ai.service.js        # Gemini prompts, Zod schemas, Puppeteer PDF
└── Frontend/
    └── src/
        ├── app.routes.jsx                # Routes
        ├── pages/Landing.jsx             # Landing page
        └── features/
            ├── auth/                     # Login, Register, Protected route, auth context
            └── interview/
                ├── pages/Home.jsx        # Dashboard: create and list interview plans
                ├── pages/Interview.jsx   # Report view: questions, roadmap, score, gaps
                ├── pages/VoiceAssistantPage.jsx  # Vapi voice interviewer
                └── services/             # API clients
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- A MongoDB database, either local or on [MongoDB Atlas](https://www.mongodb.com/atlas)
- A [Google Gemini API key](https://aistudio.google.com/app/apikey)
- A [Vapi](https://vapi.ai) account (public key and assistant ID) for the voice assistant

### 1. Clone the repository

```bash
git clone https://github.com/jyot-patel006/InterviewAI.git
cd InterviewAI
```

### 2. Set up the backend

```bash
cd Backend
npm install
```

Create `Backend/.env`:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=a_long_random_secret
GOOGLE_GENAI_API_KEY=your_gemini_api_key
```

Start the server:

```bash
npm run dev
```

The API runs at `http://localhost:3000`.

> Puppeteer downloads its own Chromium during `npm install`. This is needed for PDF generation.

### 3. Set up the frontend

In a new terminal:

```bash
cd Frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

### 4. Configure the voice assistant (optional)

Set your Vapi **public key** and **assistant ID** at the top of `Frontend/src/features/interview/pages/VoiceAssistantPage.jsx`:

```js
const PUBLIC_KEY = 'your_vapi_public_key';
const ASSISTANT_ID = 'your_vapi_assistant_id';
```

---

## 📡 API Reference

🔒 = requires login (JWT in a `token` cookie)

### Auth: `/api/auth`
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register` | Register a new user |
| POST | `/login` | Log in with email and password |
| GET | `/logout` | Clear the cookie and blacklist the token |
| GET | `/get-me` 🔒 | Get the logged-in user |

### Interview: `/api/interview`
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/` 🔒 | Generate an interview report (`multipart/form-data`: `jobDescription`, `selfDescription`, `resume` file) |
| GET | `/` 🔒 | List all of the user's reports |
| GET | `/report/:interviewId` 🔒 | Get one report |
| POST | `/resume/pdf/:interviewReportId` 🔒 | Generate and download a tailored resume PDF |

### Voice: `/api/voice`
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/history` 🔒 | Save a voice session transcript |
| GET | `/history` 🔒 | Get voice session history |

---

## 🖥️ Frontend Routes

| Route | Page | Access |
|-------|------|--------|
| `/` | Landing page | Public |
| `/register` | Sign up | Public |
| `/login` | Log in | Public |
| `/dashboard` | Create and view interview plans | 🔒 |
| `/interview/:interviewId` | Interview report | 🔒 |
| `/voice-assistant` | Voice interview practice | 🔒 |

---

## ⚠️ Notes

- The resume upload field accepts `.pdf` and `.docx`, but the backend can **only read PDFs**.
- The backend URL (`http://localhost:3000`) and the CORS origin (`http://localhost:5173`) are set for local development. Change them before deploying.

## 🔮 Future Improvements

- Support DOCX resumes
- Move frontend settings (API URL, Vapi keys) into environment variables
- Score answers given in voice practice
- Export the interview report as a PDF

---

## 👤 Author

**Jyot Patel**: [@jyot-patel006](https://github.com/jyot-patel006)
