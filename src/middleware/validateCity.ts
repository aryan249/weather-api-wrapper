import { Request, Response, NextFunction } from "express";

const CITY_REGEX = /^[a-zA-Z\s\-'.]+$/;
const MAX_CITY_LENGTH = 100;

export function validateCity(req: Request, res: Response, next: NextFunction): void {
  const city = req.params.city;

  if (!city || city.trim().length === 0) {
    res.status(400).json({
      success: false,
      error: "City name is required",
    });
    return;
  }

  if (city.length > MAX_CITY_LENGTH) {
    res.status(400).json({
      success: false,
      error: `City name must be ${MAX_CITY_LENGTH} characters or less`,
    });
    return;
  }

  if (!CITY_REGEX.test(city)) {
    res.status(400).json({
      success: false,
      error: "City name contains invalid characters",
    });
    return;
  }

  next();
}
