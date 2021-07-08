import { Request, Response } from "express";
import { redisClient } from "../services/redis";

export async function getHealth(_req: Request, res: Response): Promise<void> {
  const redisStatus = redisClient.isOpen ? "connected" : "disconnected";

  let redisPing = false;
  try {
    const pong = await redisClient.ping();
    redisPing = pong === "PONG";
  } catch {
    redisPing = false;
  }

  const healthy = redisPing;

  res.status(healthy ? 200 : 503).json({
    status: healthy ? "ok" : "degraded",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    services: {
      redis: {
        status: redisStatus,
        ping: redisPing,
      },
    },
  });
}
