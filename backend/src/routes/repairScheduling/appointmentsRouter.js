import { Router } from "express";
import appointmentsController from "../../controllers/repairScheduling/appointmentsController.js";
import { checkAccessToken } from "../../middleware/authJwtMiddleware.js";
import { checkRole } from "../../middleware/checkRoleMiddleware.js";

const router = Router();

// Create a new appointment
router.post(
  "/",
  checkAccessToken,
  checkRole("user"),
  appointmentsController.createAppointment
);

// Get all appointments
router.get(
  "/",
  checkAccessToken,
  checkRole("user"),
  appointmentsController.getAppointments
);

// Get an appointment by ID
router.get(
  "/:id",
  checkAccessToken,
  checkRole("user"),
  appointmentsController.getAppointmentById
);

// Update an appointment
router.put("/:id", checkAccessToken, appointmentsController.updateAppointment);

// Delete an appointment
router.delete(
  "/:id",
  checkAccessToken,
  checkRole("user"),
  appointmentsController.deleteAppointment
);

export default router;
