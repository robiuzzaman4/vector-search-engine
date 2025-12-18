import { connectDB } from "./config/db";
import { handleSearch } from "./routes/search";

// Database Connection
await connectDB();

const server = Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);

    // Health Check Route
    if (url.pathname === "/") {
      return new Response(
        JSON.stringify({
          status: "OK",
          uptime: process.uptime(),
          message: "E-commerce Vector Search Engine is running",
        }),
        { headers: { "Content-Type": "application/json" } }
      );
    }

    // Search Route
    if (url.pathname === "/search") {
      return await handleSearch(url);
    }

    // 404 Route
    return new Response("Route Not Found", { status: 404 });
  },
});

console.log(`🌍 Server running at http://localhost:${server.port}`);
