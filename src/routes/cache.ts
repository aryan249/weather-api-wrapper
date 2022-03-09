import { Router } from "express";
import { getCacheStats } from "../controllers/cache";
import { clearCityCache } from "../controllers/weather";
import { validateCity } from "../middleware/validateCity";

const router = Router();

router.get("/cache/stats", getCacheStats);
router.get("/cache/clear/:city", validateCity, clearCityCache);

export default router;
