import baseController from "../baseController.js";
import employeeWorkService from "../../services/repairScheduling/employeeWorkService.js";

const base = baseController(employeeWorkService);
const employeeWorkController = {
  createEmployeeWork: base.create,
  getEmployeeWork: base.getAll,
  getEmployeeWorkById: base.getById,
  updateEmployeeWork: base.update,
  deleteEmployeeWork: base.delete,
};

export default employeeWorkController;
