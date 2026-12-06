from fastapi import FastAPI

from .model import search

app = FastAPI(title="PaperTrail AI")


@app.get("/api/search")
def search_papers(q: str, k: int = 10):
    return search(q, k)
