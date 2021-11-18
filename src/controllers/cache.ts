import { Request, Response, NextFunction } from "express";
import { redisClient } from "../services/redis";

export async function getCacheStats(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const info = await redisClient.info("memory");
    const dbSize = await redisClient.dbSize();

    const usedMemory = info.match(/used_memory_human:(.+)/)?.[1]?.trim() || "unknown";

    res.json({
      success: true,
      data: {
        totalKeys: dbSize,
        usedMemory,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (err) {
    next(err);
  }
}
