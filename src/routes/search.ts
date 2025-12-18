import { db } from "../config/db";
import { getVector } from "../lib/ai";

export async function handleSearch(url: URL) {
  const query = url.searchParams.get("q");
  if (!query) {
    return new Response("Please provide a search term (?q=...)", {
      status: 400,
    });
  }

  const collection = db.collection(process.env.COLLECTION_NAME || "products");
  const queryVector = await getVector(query);

  const results = await collection
    .aggregate([
      {
        $vectorSearch: {
          index: "vector_search_index",
          path: "vector_field",
          queryVector: queryVector,
          numCandidates: 100,
          limit: 10,
        },
      },
      {
        $project: {
          vector_field: 0,
          score: { $meta: "vectorSearchScore" },
        },
      },
    ])
    .toArray();

  return Response.json(results);
}
