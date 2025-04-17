import appointmentsService from "../../services/repairScheduling/appointmentsService.js";
import baseController from "../baseController.js";

const base = baseController(appointmentsService);
const appointmentsController = {
  createAppointment: base.create,
  getAppointments: base.getAll,
  getAppointmentById: base.getById,
  updateAppointment: base.update,
  deleteAppointment: base.delete,
};

export default appointmentsController;
