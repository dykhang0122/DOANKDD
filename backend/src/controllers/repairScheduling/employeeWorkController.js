import baseController from "../baseController.js";
import employeeWorkService from "../../services/repairScheduling/employeeWorkService.js";
import generateTodaySchedules from "../../scripts/scheduleAutoService.js";

const base = baseController(employeeWorkService);
const employeeWorkController = {
  createEmployeeWork: base.create,
  getEmployeeWork: base.getAll,
  getEmployeeWorkById: base.getById,
  updateEmployeeWork: base.update,
  deleteEmployeeWork: base.delete,
  generateTodaySchedules: async (req, res) => {
    try {
      const data = await generateTodaySchedules();
      res.status(200).json({
        message: "Lịch làm việc hôm nay đã được tạo thành công.",
        data: data,
      });
    } catch (error) {
      res.status(500).json({
        message: "Lỗi khi tạo lịch làm việc hôm nay.",
        error: error.message,
      });
    }
  },
};

export default employeeWorkController;
