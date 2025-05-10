import dayjs from "dayjs";
import EmployeeWorkRule from "../models/repairScheduling/employeeWorkRule.model.js";
import EmployeeWorkSchedule from "../models/repairScheduling/employeeWork.model.js";

const generateTodaySchedules = async () => {
  const today = dayjs(); // Ngày hiện tại
  const dayName = today.format("dddd"); // VD: "Monday"
  const todayDate = today.startOf("day").toDate(); // 00:00:00

  const rules = await EmployeeWorkRule.find({
    repeatWeekly: true,
    daysOfWeek: dayName,
    excludedDates: { $ne: todayDate },
  });

  const createdSchedules = [];
  for (const rule of rules) {
    const { employeeId, startHour, endHour } = rule;

    const startTime = dayjs(
      `${today.format("YYYY-MM-DD")}T${startHour}`
    ).toDate();
    const endTime = dayjs(`${today.format("YYYY-MM-DD")}T${endHour}`).toDate();

    const exists = await EmployeeWorkSchedule.exists({ employeeId, startTime });
    if (exists) continue;

    const newSchedule = await EmployeeWorkSchedule.create({
      employeeId,
      startTime,
      endTime,
      startHour,
      endHour,
      status: "Đang trực",
      note: "Tự động tạo từ WorkRule",
    });
    createdSchedules.push(newSchedule);
  }

  console.log("✅ Đã sinh lịch làm việc hôm nay.");
  return createdSchedules;
};

export default generateTodaySchedules;
