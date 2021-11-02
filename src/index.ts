import { config } from "./config";
import express from "express";
import { connectRedis } from "./services/redis";
import weatherRoutes from "./routes/weather";
import { rateLimiter } from "./middleware/rateLimiter";
import { errorHandler } from "./middleware/errorHandler";
import { corsMiddleware } from "./middleware/cors";
import { requestLogger } from "./middleware/logger";
import { securityHeaders } from "./middleware/security";
import { compressResponse } from "./middleware/compression";
import { requestId } from "./middleware/requestId";

const app = express();

// Security & utility middleware
app.use(securityHeaders);
app.use(corsMiddleware);
app.use(compressResponse);
app.use(requestId);
app.use(requestLogger);
app.use(express.json());

// Rate limiting
app.use(rateLimiter);

// Routes
app.use(weatherRoutes);

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

// Error handling (must be last)
app.use(errorHandler);

async function start() {
  try {
    await connectRedis();
    app.listen(config.port, () => {
      console.log(`Server running on port ${config.port} [${config.nodeEnv}]`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();

export default app;
