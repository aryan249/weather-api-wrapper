import { config } from "./config";
import express from "express";
import { connectRedis } from "./services/redis";
import { setupGracefulShutdown } from "./services/shutdown";
import routes from "./routes";
import {
  rateLimiter,
  errorHandler,
  corsMiddleware,
  requestLogger,
  securityHeaders,
  compressResponse,
  requestId,
  notFound,
} from "./middleware";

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
app.use(routes);

// 404 handler
app.use(notFound);

// Error handling (must be last)
app.use(errorHandler);

async function start() {
  try {
    await connectRedis();
    const server = app.listen(config.port, () => {
      console.log(`Server running on port ${config.port} [${config.nodeEnv}]`);
    });
    setupGracefulShutdown(server);
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();

export default app;
