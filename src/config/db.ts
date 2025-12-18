import { MongoClient } from "mongodb";

const URI = process.env.MONGODB_URI || "";
const client = new MongoClient(URI);

export async function connectDB() {
  await client.connect();
  console.log("✅ MongoDB Connected");
  return client.db(process.env.DB_NAME);
}

export const db = client.db(process.env.DB_NAME);
