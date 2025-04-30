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
        { path: "serviceId" },
      ],
    },
  ],
});
const repairStatusService = {
  ...base,
  updateStatusWithLog: async (id, data) => {
    const record = await RepairStatus.findById(id);
    if (!record) throw new Error("RepairStatus not found");

    if (data.status && data.status !== record.status) {
      record.status = data.status;
      record.statusLog.push({
        status: data.status,
        time: new Date(),
      });
    }

    if (data.estimatedCompletionTime) {
      record.estimatedCompletionTime = data.estimatedCompletionTime;
    }

    return await record.save();
  },
};

export default repairStatusService;
