import appointmentsService from "../../services/repairScheduling/appointmentsService.js";
import baseController from "../baseController.js";

const base = baseController(appointmentsService);
const appointmentsController = {
  createAppointment: base.create,
  getAppointments: base.getAll,
  getAppointmentById: base.getById,
  updateAppointment: async (req, res) => {
    try {
      const appointment =
        await appointmentsService.updateAppointmentAutoRepairStatus(
          req.params.id,
          req.body
        );
      res.status(200).json(appointment);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  },
  deleteAppointment: base.delete,
};

export default appointmentsController;
