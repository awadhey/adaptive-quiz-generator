# 🧠 QuizGen AI — Adaptive Quiz Generator

Turn any PDF of study notes into a multiple-choice quiz, get topic-by-topic feedback, and see which difficulty to tackle next.

**🔗 Live demo:** https://quizgen-ai-gamma.vercel.app
*(No sign-up needed. Click **"Use this PDF"** to try it with a sample. The first request may take ~30–60 s while the server wakes up.)*

![adaptive-quiz-generator](docs/screenshot1.png)
![QuizGen AI screenshot](docs/screenshot2.png)
![QuizGen AI screenshot](docs/screenshot3.png)
![QuizGen AI screenshot](docs/screenshot4.png)

---

## ✨ Features

- **PDF → quiz in one click.** Upload lecture notes or slides; the app generates topic-tagged questions grounded in *your* material (not the model's general knowledge).
- **Difficulty-weighted scoring.** Easy, medium and hard questions are worth 1, 2 and 3 points.
- **Per-topic feedback.** Weighted accuracy for every topic, plus the recommended difficulty for your next attempt.
- **Answers explained.** Every question comes with the correct answer and an explanation.
- **Answer key never leaves the server.** Correct answers are stored server-side and only revealed after submission.
- **Try-it-now sample.** A built-in sample PDF with an animated "drop into the form" interaction.

## 🛠️ Tech stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite, Tailwind CSS 4, Motion (animations) |
| **Backend** | Python 3.13, FastAPI, Pydantic |
| **AI / RAG** | PyMuPDF (PDF parsing), SentenceTransformers `all-MiniLM-L6-v2` (embeddings), FAISS (vector search), Groq LLM `openai/gpt-oss-120b` |
| **Deployment** | Docker, Google Cloud Run, Cloud Build (CI/CD), Secret Manager, Vercel |

## 🏗️ How it works

```
 React app (Vercel)
      │  1. upload PDF
      ▼
 FastAPI (Cloud Run) ── PyMuPDF ── detect slides vs notes ── chunk text
      │                                                       │
      │                                    SentenceTransformers embeddings
      │                                                       │
      │                                              FAISS vector index
      │  2. generate quiz
      ▼
 retrieve the most relevant chunks ──► Groq LLM ──► Pydantic validation
      │                                              (reject malformed output)
      │  quiz saved server-side; answers hidden from the client
      │  3. submit answers
      ▼
 evaluate ──► weighted accuracy per topic ──► next difficulty per topic
```

**Adaptation rule (per topic):**

| Weighted accuracy | Next difficulty |
|---|---|
| below 40% | easy |
| 40% – 74% | medium |
| 75% and above | hard |

## 🔌 API

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/resources/upload` | Upload a PDF, then parse, chunk, embed and index it. Returns a `resource_id` |
| `POST` | `/quizzes/generate` | Generate a quiz from a resource. Returns a `quiz_id` and questions (no answers) |
| `POST` | `/quizzes/submit` | Submit answers. Returns per-question feedback, per-topic accuracy and the difficulty plan |
| `GET` | `/health` | Health check |

Interactive docs are available at `/docs` (Swagger UI) when the backend is running.

## 🚀 Run locally

**Prerequisites:** Python 3.13, Node.js 20+, a free [Groq API key](https://console.groq.com).

**Backend**
```bash
git clone https://github.com/awadhey/adaptive-quiz-generator.git
cd adaptive-quiz-generator
python -m venv venv
venv\Scripts\activate          # macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
```
Create a `.env` file in the project root (see `.env.example`):
```
GROQ_API_KEY=your_groq_api_key_here
```
Start the API:
```bash
uvicorn app.main:app --reload
```

**Frontend** (in a second terminal)
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173.

## ☁️ Deployment

- **Backend:** containerised with the included `Dockerfile` and deployed to **Google Cloud Run**. Every push to `main` triggers **Cloud Build** to rebuild and redeploy. The Groq key is injected from **Secret Manager**; allowed frontend origins are set through the `ALLOWED_ORIGINS` environment variable.
- **Frontend:** deployed to **Vercel** from the `frontend/` folder, with `VITE_API_URL` pointing at the Cloud Run service.

## ⚠️ Known limitations

- Uploaded files and quizzes are stored on the container's temporary disk, so they are cleared whenever the service scales down or redeploys. 
- The service scales to zero when idle, so the first request after a quiet period is slow (cold start).
- No user accounts yet, so progress isn't saved between sessions.

## 🗺️ Roadmap

- [ ] Generate a follow-up quiz that applies the recommended difficulty per topic
- [ ] Persistent storage and user accounts to track progress over time
- [ ] Mobile layout polish

## 👤 Author

**Awadhey Bhardwaj**
[GitHub](https://github.com/awadhey) · [LinkedIn](https://www.linkedin.com/in/awadhey-bhardwaj-09592b275/)
