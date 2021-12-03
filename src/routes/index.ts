import { Router } from "express";
import weatherRoutes from "./weather";
import healthRoutes from "./health";
import cacheRoutes from "./cache";

const router = Router();

router.use(weatherRoutes);
router.use(healthRoutes);
router.use(cacheRoutes);

export default router;
