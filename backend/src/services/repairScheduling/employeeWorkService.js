import baseService from "../baseService.js";
import EmployeeWorkSchedule from "../../models/repairScheduling/employeeWork.model.js";

const base = baseService(EmployeeWorkSchedule, {
  populateFields: ["appointmentId", "employeeId"],
});
const employeeWorkService = {
  ...base,
};

export default employeeWorkService;
