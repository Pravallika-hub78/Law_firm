/*const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const multer = require("multer");
const fs = require("fs");
const pdfParse = require("pdf-parse");
const OpenAI = require("openai");
const { Pinecone } = require("@pinecone-database/pinecone");
const { v4: uuidv4 } = require("uuid");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

/* ================= INIT ================= */

/*console.log("🚀 Starting server...");

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
console.log("✅ OpenAI initialized");

const pinecone = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
console.log("✅ Pinecone initialized");

// ✅ BEST PRACTICE (v2): use host if you have it
// Put this in .env: PINECONE_HOST=xxxxx (from Pinecone console -> index details)
const index = process.env.PINECONE_HOST
  ? pinecone.index({ host: process.env.PINECONE_HOST })
  : pinecone.index(process.env.PINECONE_INDEX);

console.log("✅ Pinecone index ready");

/* ================= HELPERS ================= */

/*function chunkText(text, size = 800) {
  if (!text || typeof text !== "string") return [];
  const clean = text.trim();
  if (!clean) return [];

  const chunks = [];
  for (let i = 0; i < clean.length; i += size) {
    const chunk = clean.slice(i, i + size).trim();
    if (chunk) chunks.push(chunk);
  }
  return chunks;
}

/* ================= UPLOAD DOCUMENT ================= */

/*app.post("/api/upload", upload.single("file"), async (req, res) => {
  console.log("📥 Upload endpoint hit");
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    let text = "";
    if (req.file.mimetype === "application/pdf") {
      const data = await pdfParse(fs.readFileSync(req.file.path));
      text = data.text;
    } else {
      text = fs.readFileSync(req.file.path, "utf8");
    }

    const chunks = chunkText(text);
    console.log("CHUNKS CREATED:", chunks.length);

    if (!chunks.length) return res.status(400).json({ error: "Empty document" });

    for (let i = 0; i < chunks.length; i++) {
      console.log(`➡️ Embedding chunk ${i + 1}/${chunks.length}`);

      const embedding = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: chunks[i],
        // dimensions: 1536, // optional; you can remove this too
      });

      const values = embedding?.data?.[0]?.embedding;
      if (!values || !values.length) {
        console.log("❌ Empty embedding returned");
        continue;
      }

      // ✅ FIX: Pinecone expects `records`, not `vectors`
      await index.upsert({
        records: [
          {
            id: uuidv4(),
            values: Array.from(values), // ensures plain number[]
            metadata: { text: chunks[i] },
          },
        ],
      });

      console.log("✅ Upserted chunk", i + 1);
    }

    fs.unlinkSync(req.file.path);
    res.json({ success: true, message: "Document indexed" });
  } catch (err) {
    console.error("🔥 UPLOAD ERROR:", err);
    res.status(500).json({ error: "Upload failed", details: err.message });
  }
});

/* ================= CHAT ================= */

/*app.post("/api/chat", async (req, res) => {
  console.log("💬 Chat endpoint hit");
  try {
    const { message } = req.body;
    if (!message?.trim()) return res.status(400).json({ error: "Message required" });

    const embedding = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: message,
    });

    const queryVector = embedding.data[0].embedding;

    const result = await index.query({
      vector: Array.from(queryVector),
      topK: 5,
      includeMetadata: true,
    });

    const context = (result.matches || [])
      .map((m) => m?.metadata?.text || "")
      .filter(Boolean)
      .join("\n");

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a legal AI assistant. Answer using bullet points." },
        { role: "user", content: `Context:\n${context}\n\nQuestion: ${message}` },
      ],
    });

    res.json({ reply: completion.choices[0].message.content });
  } catch (err) {
    console.error("🔥 CHAT ERROR:", err);
    res.status(500).json({ error: "Chat failed", details: err.message });
  }
});

app.listen(5000, () => console.log("✅ Server running on port 5000"));
*/

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const multer = require("multer");
const fs = require("fs");
const pdfParse = require("pdf-parse");
const OpenAI = require("openai/index.js");
const { Pinecone } = require("@pinecone-database/pinecone");
const { v4: uuidv4 } = require("uuid");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

/* ================= INIT ================= */

console.log("🚀 Starting server...");

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
console.log("✅ OpenAI initialized");

const pinecone = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
console.log("✅ Pinecone initialized");

// ✅ BEST PRACTICE (v2): use host if you have it
// Put this in .env: PINECONE_HOST=xxxxx (from Pinecone console -> index details)
const index = process.env.PINECONE_HOST
  ? pinecone.index({ host: process.env.PINECONE_HOST })
  : pinecone.index(process.env.PINECONE_INDEX);

console.log("✅ Pinecone index ready");

/* ================= HELPERS ================= */

// Slightly improved chunking: cleans whitespace + adds overlap for better retrieval
function chunkText(text, size = 900, overlap = 150) {
  if (!text || typeof text !== "string") return [];
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return [];

  const chunks = [];
  let i = 0;

  while (i < clean.length) {
    const end = Math.min(i + size, clean.length);
    const chunk = clean.slice(i, end).trim();
    if (chunk) chunks.push(chunk);
    i += size - overlap;
  }

  return chunks;
}

/* ================= UPLOAD DOCUMENT ================= */

app.post("/api/upload", upload.single("file"), async (req, res) => {
  console.log("📥 Upload endpoint hit");
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    let text = "";
    if (req.file.mimetype === "application/pdf") {
      const data = await pdfParse(fs.readFileSync(req.file.path));
      text = data.text;
    } else {
      text = fs.readFileSync(req.file.path, "utf8");
    }

    const chunks = chunkText(text);
    console.log("CHUNKS CREATED:", chunks.length);

    if (!chunks.length) {
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ error: "Empty document" });
    }

    // ✅ FIX 1: One docId per upload (lets you filter/delete/update later)
    const docId = uuidv4();
    const filename = req.file.originalname;
    console.log("✅ Stored docId:", docId);
    console.log("✅ Filename:", filename);


    // ✅ FIX 2: Batch embeddings (much faster/cheaper)
    console.log("➡️ Creating embeddings (batch)...");
    const embeddingResp = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: chunks,
    });

    const records = embeddingResp.data.map((item, i) => ({
      // ✅ FIX 1: Stable chunk IDs
      id: `${docId}_${i}`,
      values: Array.from(item.embedding),
      metadata: {
        docId,
        filename,
        chunkIndex: i,
        text: chunks[i], // optional but useful
        createdAt: new Date().toISOString(),
      },
    }));

    // ✅ FIX 2: Batch upsert (Pinecone recommended)
    console.log("➡️ Upserting to Pinecone in batches...");
    const batchSize = 100;
    for (let i = 0; i < records.length; i += batchSize) {
      await index.upsert({ records: records.slice(i, i + batchSize) });
      console.log(
        `✅ Upserted batch ${(i / batchSize) + 1}/${Math.ceil(records.length / batchSize)}`
      );
    }

    fs.unlinkSync(req.file.path);

    res.json({
      success: true,
      message: "Document indexed",
      docId,
      filename,
      chunksStored: chunks.length,
    });
  } catch (err) {
    console.error("🔥 UPLOAD ERROR:", err);
    // cleanup file if exists
    if (req.file?.path && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ error: "Upload failed", details: err.message });
  }
});

/* ================= CHAT ================= */

app.post("/api/chat", async (req, res) => {
  console.log("💬 Chat endpoint hit");
  try {
    const { message, docId } = req.body;

    if (!message?.trim()) return res.status(400).json({ error: "Message required" });

    // Embed the user query
    const embedding = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: message,
    });

    const queryVector = embedding.data[0].embedding;

    // ✅ FIX 3: Filter by docId (prevents mixing across multiple docs)
    // If docId is not provided, it will search the whole index (optional behavior).
    const queryPayload = {
      vector: Array.from(queryVector),
      topK: 5,
      includeMetadata: true,
      ...(docId ? { filter: { docId } } : {}),
    };

    const result = await index.query(queryPayload);

    const context = (result.matches || [])
      .map((m) => m?.metadata?.text || "")
      .filter(Boolean)
      .join("\n");

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a legal AI assistant. Answer using bullet points." },
        { role: "user", content: `Context:\n${context}\n\nQuestion: ${message}` },
      ],
    });

    res.json({
      reply: completion.choices[0].message.content,
      usedDocId: docId || null,
      matches: (result.matches || []).length,
    });
  } catch (err) {
    console.error("🔥 CHAT ERROR:", err);
    res.status(500).json({ error: "Chat failed", details: err.message });
  }
});

app.listen(5000, () => console.log("✅ Server running on port 5000")); 

