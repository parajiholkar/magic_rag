import { performance } from "node:perf_hooks";

export function logAnswerTiming(requestId, stage, status, durationMs, queryIndex) {
  console.info("[rag.answer.timing]", JSON.stringify({ requestId, stage, status, durationMs, queryIndex }));
}

export async function timeAnswerStage(requestId, stage, operation, queryIndex) {
  const start = performance.now();
  logAnswerTiming(requestId, stage, "started", undefined, queryIndex);
  let status = "failed";
  try {
    const result = await operation();
    status = "completed";
    return result;
  } finally {
    logAnswerTiming(requestId, stage, status, Math.round(performance.now() - start), queryIndex);
  }
}
