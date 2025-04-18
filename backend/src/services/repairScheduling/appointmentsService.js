import baseService from "../baseService.js";
import Appointment from "../../models/repairScheduling/appointments.model.js";
import repairStatusService from "./repairStatusService.js";

const base = baseService(Appointment, {
  populateFields: ["userId", "deviceTemplateId", "serviceId", "employeeId"],
});

const appointmentsService = {
  ...base,
  async updateAppointmentAutoRepairStatus(id, data) {
    const update = await base.update(id, data);
    if (update && data.status === "confirmed") {
      const existed = await repairStatusService.getOne({
        appointmentId: update._id,
      });

      if (!existed) {
        await repairStatusService.create({
          appointmentId: update._id,
          status: "In Repair",
          statusLog: [{ status: "In Repair", time: new Date() }],
        });
      }
    }
    return update;
  },
};
export default appointmentsService;
