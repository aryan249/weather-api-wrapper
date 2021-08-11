import { Server } from "http";
import { redisClient } from "./redis";

export function setupGracefulShutdown(server: Server): void {
  const shutdown = async (signal: string) => {
    console.log(`\n${signal} received. Starting graceful shutdown...`);

    server.close(() => {
      console.log("HTTP server closed");
    });

    try {
      await redisClient.quit();
      console.log("Redis connection closed");
    } catch {
      console.error("Error closing Redis connection");
    }

    process.exit(0);
  };

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
}
