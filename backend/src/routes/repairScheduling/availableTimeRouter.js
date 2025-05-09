import availableTimeController from "../../controllers/repairScheduling/availableTimeController.js";
import { Router } from "express";

const router = Router();

// Get Available Time
router.get("/", availableTimeController.getAvailableTime);

export default router;
