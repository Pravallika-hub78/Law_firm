import dotenv from "dotenv";
dotenv.config();

import OpenAI from "openai";
import { Pinecone } from "@pinecone-database/pinecone";
import crypto from "crypto";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const pc = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});

// MUST be your real index name
const index = pc.index("lawfirm");

async function run() {
  const text = "Hello Pinecone test";

  const emb = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: text,
  });

  const vector = emb.data[0].embedding;

  console.log("Vector length:", vector.length);

  const response = await index.namespace("default").upsert({
    vectors: [
      {
        id: crypto.randomUUID(),
        values: vector,
        metadata: { text },
      },
    ],
  });

  console.log("Upsert response:", response);
  console.log("✅ SUCCESS");
}

run().catch(console.error);
