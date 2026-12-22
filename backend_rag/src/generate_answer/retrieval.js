import "dotenv/config";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { createClient } from "@supabase/supabase-js";
import { timeAnswerStage } from "./answerTiming.js";

const client = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

const embeddings = new GoogleGenerativeAIEmbeddings({
  modelName: "gemini-embedding-2",
  apiKey: process.env.GOOGLE_API_KEY,
});

export default async function getSimilarityResults(query, fileName, { requestId, queryIndex } = {}) {
  const queryEmbedding = await timeAnswerStage(
    requestId, "embedding", () => embeddings.embedQuery(query), queryIndex
  );

  const data = await timeAnswerStage(requestId, "supabase_search", async () => {
    const { data, error } = await client.rpc("hybrid_search", {
      query_text: query,
      query_embedding: queryEmbedding,
      source_file: fileName,
      match_count: 5,
    });

    if (error) {
      throw new Error(`Hybrid search failed: ${error.message}`);
    }
    return data;
  }, queryIndex);

  return (data ?? []).map((row) => ({
    id: String(row.id),
    pageContent: row.content,
    metadata: row.metadata,
    hybrid_score: row.hybrid_score
  }));
}
