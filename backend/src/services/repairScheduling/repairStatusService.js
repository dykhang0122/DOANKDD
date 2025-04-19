import baseService from "../baseService.js";
import RepairStatus from "../../models/repairScheduling/repairStatus.model.js";

const base = baseService(RepairStatus, {
  populateFields: [
    {
      path: "appointmentId",
      populate: [
        { path: "userId" },
        { path: "deviceTemplateId" },
        { path: "employeeId" },
      ],
    },
  ],
});
const repairStatusService = {
  ...base,
};

export default repairStatusService;
