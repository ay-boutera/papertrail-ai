# PaperTrail AI
Scientific paper discovery and knowledge mapping.

| Folder | Content |
|---|---|
| `data/` | datasets (not in Git) |
| `notebooks/` | exploration and experiments |
| `src/` | data and ML code |
| `models/` | trained artifacts (not in Git) |
| `backend/` | FastAPI serving the model |
| `frontend/` | React app |
| `reports/`, `presentation/` | deliverables |

## Run
Backend: `cd backend && pip install -r requirements.txt && uvicorn app.main:app --reload`

Frontend: `cd frontend && npm install && npm run dev`
