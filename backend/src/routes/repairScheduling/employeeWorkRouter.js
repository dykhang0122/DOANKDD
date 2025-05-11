import { Router } from "express";
import employeeWorkController from "../../controllers/repairScheduling/employeeWorkController.js";
import { checkAccessToken } from "../../middleware/authJwtMiddleware.js";
import { checkRole } from "../../middleware/checkRoleMiddleware.js";

const router = Router();

// Create a new employee work schedule
router.post("/generate-today", employeeWorkController.generateTodaySchedules);

// Create a new employee work schedule
router.post(
  "/",
  checkAccessToken,
  checkRole("admin"),
  employeeWorkController.createEmployeeWork
);

// Get all employee work schedules
router.get(
  "/",
  checkAccessToken,
  checkRole("admin"),
  employeeWorkController.getEmployeeWork
);

// Get a specific employee work schedule by ID
router.get("/:id", employeeWorkController.getEmployeeWorkById);

// Update an employee work schedule by ID
router.put("/:id", checkAccessToken, employeeWorkController.updateEmployeeWork);

// Delete an employee work schedule by ID
router.delete(
  "/:id",
  checkAccessToken,
  checkRole("admin"),
  employeeWorkController.deleteEmployeeWork
);

export default router;
