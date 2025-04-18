import { Router } from "express";
import repairStatusController from "../../controllers/repairScheduling/repairStatusController.js";
import { checkAccessToken } from "../../middleware/authJwtMiddleware.js";
import { checkRole } from "../../middleware/checkRoleMiddleware.js";

const router = Router();

// Create a new repair status
router.post("/", checkAccessToken, repairStatusController.createRepairStatus);

// Get all repair statuses
router.get("/", checkAccessToken, repairStatusController.getAllRepairStatuses);

// Get a repair status by ID
router.get(
  "/:id",
  checkAccessToken,
  repairStatusController.getRepairStatusById
);

// Update a repair status by ID
router.put(
  "/:id",
  checkAccessToken,
  repairStatusController.updateRepairStatusById
);

// Delete a repair status by ID
router.delete(
  "/:id",
  checkAccessToken,
  checkRole("admin"),
  repairStatusController.deleteRepairStatusById
);

export default router;
