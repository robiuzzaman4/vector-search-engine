import { MongoClient } from "mongodb";
import { pipeline } from "@huggingface/transformers";
import productsData from "../data/products.json";

interface Product {
  name: string;
  description: string;
  category: string;
  price: number;
  vector_field?: number[];
}

const URI = process.env.MONGODB_URI || "";
const client = new MongoClient(URI);

async function run() {
  try {
    console.time("Processing Time");
    await client.connect();
    const db = client.db(process.env.DB_NAME);
    const collection = db.collection<Product>(
      process.env.COLLECTION_NAME || "products"
    );

    console.log("Loading AI Model...");
    const extractor = await pipeline(
      "feature-extraction",
      "Xenova/all-MiniLM-L6-v2"
    );

    const products = productsData as Product[];

    console.log(`Generating vectors for ${products.length} products...`);

    for (const product of products) {
      const text = `${product.name} ${product.description}`;
      const output = await extractor(text, {
        pooling: "mean",
        normalize: true,
      });

      product.vector_field = Array.from(output.data as any);
    }

    await collection.deleteMany({}); // Clear old data
    await collection.insertMany(products);

    console.log("✅ Bulk Import Complete!");
    console.timeEnd("Processing Time");
  } catch (err) {
    console.error("❌ Error:", err);
  } finally {
    await client.close();
  }
}

run();
