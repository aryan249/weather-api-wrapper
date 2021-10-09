import { Request, Response, NextFunction } from "express";
import { AxiosError } from "axios";
import { ApiResponse } from "../types";

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  console.error("Error:", err.message);

  if (err instanceof AxiosError) {
    const status = err.response?.status;

    if (status === 404) {
      const response: ApiResponse<never> = {
        success: false,
        error: "City not found. Please check the city name and try again.",
      };
      res.status(404).json(response);
      return;
    }

    if (status === 401) {
      const response: ApiResponse<never> = {
        success: false,
        error: "Invalid API key. Check your OPENWEATHER_API_KEY.",
      };
      res.status(401).json(response);
      return;
    }

    if (status === 429) {
      const response: ApiResponse<never> = {
        success: false,
        error: "OpenWeatherMap API rate limit exceeded. Try again later.",
      };
      res.status(429).json(response);
      return;
    }

    const response: ApiResponse<never> = {
      success: false,
      error: `OpenWeatherMap API error: ${err.message}`,
    };
    res.status(status || 502).json(response);
    return;
  }

  if (err.message === "OPENWEATHER_API_KEY is not set") {
    const response: ApiResponse<never> = {
      success: false,
      error: "Server configuration error: API key not set.",
    };
    res.status(500).json(response);
    return;
  }

  const response: ApiResponse<never> = {
    success: false,
    error: "Internal server error",
  };
  res.status(500).json(response);
}
