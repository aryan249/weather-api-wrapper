import { Router } from "express";
import {
  getCurrentWeather,
  getForecast,
  clearCityCache,
} from "../controllers/weather";

const router = Router();

router.get("/weather/:city", getCurrentWeather);
router.get("/weather/:city/forecast", getForecast);
router.get("/cache/clear/:city", clearCityCache);

export default router;
