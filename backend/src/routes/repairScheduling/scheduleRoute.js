import scheduleController from "../../controllers/repairScheduling/scheduleController.js";
import { Router } from "express";

const router = Router();

// Get Available Time
router.get("/available-time", scheduleController.getAvailableTime);

// Get Month Schedule
router.get("/monthly-status", scheduleController.getMonthSchedule);

export default router;
