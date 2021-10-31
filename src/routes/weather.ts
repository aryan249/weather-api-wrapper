import { Router } from "express";
import { getCurrentWeather, getForecast } from "../controllers/weather";
import { validateCity } from "../middleware/validateCity";

const router = Router();

router.get("/weather/:city", validateCity, getCurrentWeather);
router.get("/weather/:city/forecast", validateCity, getForecast);

export default router;
