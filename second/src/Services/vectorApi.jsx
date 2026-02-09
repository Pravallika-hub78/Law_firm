export async function searchVector(query, topK = 5) {
  const res = await fetch("http://localhost:5050/api/search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, topK }),
  });
  return res.json();
}
