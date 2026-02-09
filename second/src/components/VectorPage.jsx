import { useState } from "react";

export default function SearchVector() {
  const [q, setQ] = useState("");
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);

  async function search() {
    if (!q.trim()) return;

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5050/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: q,
          topK: 5,
        }),
      });

      const data = await res.json();
      setMatches(data.matches || []);
    } catch (err) {
      console.error("Search failed:", err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Vector Search</h2>

      <input
        type="text"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Ask something..."
        style={{ width: "60%", padding: 8 }}
      />

      <button onClick={search} disabled={loading} style={{ marginLeft: 10 }}>
        {loading ? "Searching..." : "Search"}
      </button>

      <ul>
        {matches.map((m) => (
          <li key={m.id} style={{ marginTop: 10 }}>
            <strong>Score:</strong> {m.score.toFixed(3)}
            <br />
            <strong>Text:</strong> {m.metadata?.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
