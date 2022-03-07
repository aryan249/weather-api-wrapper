import { Request, Response, NextFunction } from "express";
import { fetchCurrentWeather, fetchForecast } from "../services/weather";
import { getCache, setCache, deleteCache } from "../services/redis";
import { config } from "../config";
import { WeatherData, ForecastData, ApiResponse } from "../types";

const CACHE_TTL = config.cacheTtl;

export async function getCurrentWeather(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const city = req.params.city.toLowerCase();
    const cacheKey = `weather:${city}`;

    const cached = await getCache<WeatherData>(cacheKey);
    if (cached) {
      const response: ApiResponse<WeatherData> = {
        success: true,
        data: cached,
        cached: true,
      };
      res.json(response);
      return;
    }

    const data = await fetchCurrentWeather(city);
    await setCache(cacheKey, data, CACHE_TTL);

    const response: ApiResponse<WeatherData> = {
      success: true,
      data,
      cached: false,
    };
    res.json(response);
  } catch (err) {
    next(err);
  }
}

export async function getForecast(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const city = req.params.city.toLowerCase();
    const cacheKey = `forecast:${city}`;

    const cached = await getCache<ForecastData>(cacheKey);
    if (cached) {
      const response: ApiResponse<ForecastData> = {
        success: true,
        data: cached,
        cached: true,
      };
      res.json(response);
      return;
    }

    const data = await fetchForecast(city);
    await setCache(cacheKey, data, CACHE_TTL);

    const response: ApiResponse<ForecastData> = {
      success: true,
      data,
      cached: false,
    };
    res.json(response);
  } catch (err) {
    next(err);
  }
}

export async function clearCityCache(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const city = req.params.city.toLowerCase();
    const deleted = await deleteCache(`*:${city}`);

    res.json({
      success: true,
      message: `Cleared ${deleted} cached entries for "${city}"`,
    });
  } catch (err) {
    next(err);
  }
}
