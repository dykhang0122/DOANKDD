import baseService from "../baseService.js";
import Appointment from "../../models/repairScheduling/appointments.model.js";

const base = baseService(Appointment, {
  populateFields: ["userId", "deviceTemplateId", "serviceId", "employeeId"],
});

const appointmentsService = {
  ...base,
};

export default appointmentsService;
