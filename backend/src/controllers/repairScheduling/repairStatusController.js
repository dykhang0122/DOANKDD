import baseController from "../baseController.js";
import repairStatusService from "../../services/repairScheduling/repairStatusService.js";

const base = baseController(repairStatusService);
const repairStatusController = {
  createRepairStatus: base.create,
  getAllRepairStatuses: base.getAll,
  getRepairStatusById: base.getById,
  updateRepairStatusById: base.update,
  deleteRepairStatusById: base.delete,
};

export default repairStatusController;
