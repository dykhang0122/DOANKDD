import EmployeeWorkSchedule from "../../models/repairScheduling/employeeWork.model.js";
import availableTimeService from "./availableTimeService.js";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc.js";

dayjs.extend(utc);

const scheduleService = {
  getAvailableTime: async (dateStr) => {
    const availableTime = await availableTimeService.getAvailableTime(dateStr);
    return availableTime;
  },

  getAnAvailableTime: async (employeeWorkScheduleId, dateStr) => {
    const availableTime = await availableTimeService.getAnAvailableTime(
      employeeWorkScheduleId,
      dateStr
    );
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

      // Kiểm tra nếu ngày nằm trong excludedDates của bất kỳ lịch nào
      const isDayOff = schedules.some((w) =>
        (w.excludedDates || []).some((d) =>
          dayjs(d).utc().isSame(dayjs(currentDateStr), "day")
        )
      );

      let status = "working";
      if (isDayOff) {
        status = "off";
      } else if (appointmentCount > 0) {
        status = "busy";
      }

      result.push({ date: currentDateStr, status, appointmentCount });
    }

    return result;
  },

  setDayOff: async (employeeId, dateStr) => {
    const targetDate = dayjs(dateStr, "YYYY-MM-DD")
      .utc()
      .startOf("day")
      .toDate();

    const schedule = await EmployeeWorkSchedule.findOne({ employeeId });

    if (!schedule) {
      return {
        success: false,
        message: "Không tìm thấy bản ghi lịch làm việc của nhân viên.",
      };
    }

    const alreadyExists = (schedule.excludedDates || []).some((d) =>
      dayjs(d).isSame(targetDate, "day")
    );

    if (!alreadyExists) {
      schedule.excludedDates.push(targetDate);
      schedule.markModified("excludedDates"); // rất quan trọng
      await schedule.save();
    }

    return {
      success: true,
      message: `Đã thêm ngày nghỉ ${dateStr} vào excludedDates.`,
    };
  },

  removeDayOff: async (employeeId, dateStr) => {
    const targetDate = dayjs(dateStr, "YYYY-MM-DD")
      .utc()
      .startOf("day")
      .toDate();

    const schedule = await EmployeeWorkSchedule.findOne({ employeeId });

    if (!schedule) {
      return {
        success: false,
        message: "Không tìm thấy bản ghi lịch làm việc của nhân viên.",
      };
    }

    const originalLength = schedule.excludedDates.length;

    schedule.excludedDates = schedule.excludedDates.filter(
      (d) => !dayjs(d).utc().isSame(targetDate, "day")
    );

    if (schedule.excludedDates.length < originalLength) {
      schedule.markModified("excludedDates");
      await schedule.save();

      return {
        success: true,
        message: `Đã xóa ngày nghỉ ${dateStr} khỏi excludedDates.`,
      };
    } else {
      return {
        success: false,
        message: `Ngày ${dateStr} không nằm trong danh sách nghỉ.`,
      };
    }
  },
};

export default scheduleService;
