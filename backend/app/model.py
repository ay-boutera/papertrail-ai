"""Load the trained artifacts from /models here."""


def search(query: str, k: int = 10) -> list[dict]:
    # TODO: embed the query and return the k nearest papers
    return [{"id": "demo", "title": f"Placeholder result for: {query}", "score": 1.0}][:k]
