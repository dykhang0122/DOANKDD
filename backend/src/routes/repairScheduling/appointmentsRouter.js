import { Router } from "express";
import appointmentsController from "../../controllers/repairScheduling/appointmentsController.js";
import { checkAccessToken } from "../../middleware/authJwtMiddleware.js";
import { checkRole } from "../../middleware/checkRoleMiddleware.js";

const router = Router();

// Create a new appointment
router.post("/", checkAccessToken, appointmentsController.createAppointment);

// Get all appointments
router.get(
  "/",
  checkAccessToken,
  checkRole("admin"),
  appointmentsController.getAppointments
);

// Get Appointment With Phone & OderID
router.get("/lookup", appointmentsController.lookupAppointment);

// Get an appointment by ID
router.get("/:id", checkAccessToken, appointmentsController.getAppointmentById);

// Update an appointment
router.put("/:id", checkAccessToken, appointmentsController.updateAppointment);

// Delete an appointment
router.delete(
  "/:id",
  checkAccessToken,
  checkRole("admin"),
  appointmentsController.deleteAppointment
);

export default router;
