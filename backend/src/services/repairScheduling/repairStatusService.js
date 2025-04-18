import baseService from "../baseService.js";
import RepairStatus from "../../models/repairScheduling/repairStatus.model.js";

const base = baseService(RepairStatus, { populateFields: ["appointmentId"] });
const repairStatusService = {
  ...base,
};

export default repairStatusService;
