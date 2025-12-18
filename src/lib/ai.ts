import { pipeline } from "@huggingface/transformers";

console.log("🚀 Loading AI Model...");
const extractor = await pipeline(
  "feature-extraction",
  "Xenova/all-MiniLM-L6-v2"
);

export async function getVector(text: string) {
  const output = await extractor(text, {
    pooling: "mean",
    normalize: true,
  });
  return Array.from(output.data as any);
}
