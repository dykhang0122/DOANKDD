import scheduleService from "../../services/repairScheduling/scheduleService.js";

const scheduleController = {
  getAvailableTime: async (req, res) => {
    try {
      const { date } = req.query;
      const availableTime = await scheduleService.getAvailableTime(date);
      console.log(availableTime);
      res.status(200).json(availableTime);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
  getMonthSchedule: async (req, res) => {
    try {
      const { employeeId, month: monthStr } = req.query;
      const data = await scheduleService.getMonthSchedule(employeeId, monthStr);
      res.status(200).json({
        message: "Lịch làm việc tháng đã được lấy thành công.",
        data: data,
      });
    } catch (error) {
      res.status(500).json({
        message: "Lỗi khi lấy lịch làm việc tháng.",
        error: error.message,
      });
    }
  },
};

export default scheduleController;
