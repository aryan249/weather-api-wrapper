import { Router } from "express";
import {
  getCurrentWeather,
  getForecast,
  clearCityCache,
} from "../controllers/weather";
import { validateCity } from "../middleware/validateCity";

const router = Router();

router.get("/weather/:city", validateCity, getCurrentWeather);
router.get("/weather/:city/forecast", validateCity, getForecast);
router.get("/cache/clear/:city", validateCity, clearCityCache);

export default router;
