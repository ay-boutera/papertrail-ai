import { useState } from "react";
import { searchPapers } from "./api.js";

export default function App() {
  const [query, setQuery] = useState("");
  const [papers, setPapers] = useState([]);
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      setPapers(await searchPapers(query));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main>
      <h1>PaperTrail AI</h1>
      <form onSubmit={onSubmit}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} required />
        <button>Search</button>
      </form>
      {error && <p>{error}</p>}
      <ul>{papers.map((p) => <li key={p.id}>{p.title}</li>)}</ul>
    </main>
  );
}
