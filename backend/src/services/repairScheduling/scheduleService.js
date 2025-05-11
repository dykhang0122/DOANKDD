import EmployeeWorkSchedule from "../../models/repairScheduling/employeeWork.model.js";
import availableTimeService from "./availableTimeService.js";
import dayjs from "dayjs";

const scheduleService = {
  getAvailableTime: async (dateStr) => {
    const availableTime = await availableTimeService.getAvailableTime(dateStr);
    return availableTime;
  },

  getMonthSchedule: async (employeeId, monthStr) => {
    const startOfMonth = dayjs(`${monthStr}-01`).startOf("month").toDate();
    const endOfMonth = dayjs(`${monthStr}-01`).endOf("month").toDate();

    const schedules = await EmployeeWorkSchedule.find({
      employeeId,
      $or: [
        {
          startTime: { $lte: endOfMonth },
          endTime: { $gte: startOfMonth },
        },
        {
          appointmentId: { $exists: true, $ne: [] },
        },
      ],
    }).populate("appointmentId");

    const totalDays = dayjs(endOfMonth).date();
    const result = [];

    for (let day = 1; day <= totalDays; day++) {
      const dateStr = `${monthStr}-${String(day).padStart(2, "0")}`;
      const currentDateStr = dayjs(dateStr).format("YYYY-MM-DD");

      // Lấy tất cả work trong ngày
      const workInDay = schedules.filter(
        (w) => dayjs(w.startTime).format("YYYY-MM-DD") === currentDateStr
      );

      // Tính số lượng cuộc hẹn theo ngày
      const appointmentCount = schedules
        .flatMap((w) => w.appointmentId || [])
        .filter(
          (appt) =>
            dayjs(appt.appointmentTime).format("YYYY-MM-DD") === currentDateStr
        ).length;

      let status = "working";

      if (workInDay.length > 0) {
        const hasOff = workInDay.some((w) => w.status === "Nghỉ");
        if (hasOff) {
          status = "off";
        } else if (appointmentCount > 0) {
          status = "busy";
        }
      } else if (appointmentCount > 0) {
        status = "busy";
      }

      result.push({ date: currentDateStr, status, appointmentCount });
    }

    return result;
  },
};

export default scheduleService;
