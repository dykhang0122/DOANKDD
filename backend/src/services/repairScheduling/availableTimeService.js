import dayjs from "dayjs";
import Appointment from "../../models/repairScheduling/appointments.model.js";
import EmployeeWorkSchedule from "../../models/repairScheduling/employeeWork.model.js";

const availableTimeService = {
  async getAvailableTime(dateStr) {
    const date = dayjs(dateStr);
    const startOfDay = date.startOf("day").toDate();
    const endOfDay = date.endOf("day").toDate();

    // Lấy tất cả lịch trực đang hoạt động, bỏ qua ngày nghỉ
    const shifts = await EmployeeWorkSchedule.find({
      status: "Đang trực",
      excludedDates: { $nin: [startOfDay] },
    })
      .populate("employeeId")
      .populate({
        path: "appointmentId",
        populate: { path: "serviceId" },
      });

    // Khung giờ làm việc mặc định mỗi ngày
    const slotList = [];
    for (let hour = 8; hour < 17; hour++) {
      slotList.push(`${hour.toString().padStart(2, "0")}:00`);
    }

    const busySlotMap = {};

    for (const shift of shifts) {
      const techName = shift.employeeId?.fullName || "Kỹ thuật viên";

      const shiftStart = new Date(
        `${dateStr}T${shift.startHour || "08:00"}:00`
      );
      const shiftEnd = new Date(`${dateStr}T${shift.endHour || "17:00"}:00`);

      for (const slot of slotList) {
        const slotTime = new Date(`${dateStr}T${slot}:00`);

        if (slotTime < shiftStart || slotTime >= shiftEnd) continue;

        const isBusy = (shift.appointmentId || []).some((appt) => {
          const bufferTime = 15;
          const apptStart = appt.appointmentTime;
          const duration =
            (appt.serviceId?.estimatedDuration || 60) + bufferTime;
          const apptEnd = new Date(apptStart.getTime() + duration * 60000);
          return slotTime >= apptStart && slotTime < apptEnd;
        });

        if (isBusy) {
          if (!busySlotMap[slot]) busySlotMap[slot] = [];
          busySlotMap[slot].push(techName);
        }
      }
    }

    // Tìm các khung giờ còn ít nhất 1 người rảnh
    const availableTimes = slotList.filter((slot) => {
      const busyCount = busySlotMap[slot]?.length || 0;
      return busyCount < shifts.length;
    });

    return {
      availableTimes,
      shifts,
      fullSlots: busySlotMap,
    };
  },

  async getAnAvailableTime(employeeWorkScheduleId, dateStr) {
    console.log("Input ID:", employeeWorkScheduleId);
    console.log("Input date:", dateStr);

    const date = dayjs(dateStr);
    const startOfDay = date.startOf("day").toDate();

    // Debug: Kiểm tra tất cả documents
    const allShifts = await EmployeeWorkSchedule.find({});
    console.log("Total shifts:", allShifts.length);
    console.log(
      "All IDs:",
      allShifts.map((s) => s._id.toString())
    );

    // Debug: Kiểm tra document có tồn tại không
    const shiftExists = await EmployeeWorkSchedule.findById(
      employeeWorkScheduleId
    );
    console.log("Document exists:", !!shiftExists);
    if (shiftExists) {
      console.log("Status:", shiftExists.status);
      console.log("ExcludedDates:", shiftExists.excludedDates);
    }

    // Đơn giản hóa query như getAvailableTime
    const shift = await EmployeeWorkSchedule.findOne({
      _id: employeeWorkScheduleId,
      status: "Đang trực",
      excludedDates: { $nin: [startOfDay] },
    })
      .populate("employeeId")
      .populate({
        path: "appointmentId",
        populate: { path: "serviceId" },
      });

    if (!shift) {
      return {
        availableTimes: [],
        shift: null,
        message: "Nhân viên không có lịch trực trong ngày này",
      };
    }

    // Khung giờ làm việc mặc định mỗi ngày
    const slotList = [];
    for (let hour = 8; hour < 17; hour++) {
      slotList.push(`${hour.toString().padStart(2, "0")}:00`);
    }

    const busySlots = [];
    const shiftStart = new Date(`${dateStr}T${shift.startHour || "08:00"}:00`);
    const shiftEnd = new Date(`${dateStr}T${shift.endHour || "17:00"}:00`);

    for (const slot of slotList) {
      const slotTime = new Date(`${dateStr}T${slot}:00`);

      // Kiểm tra slot có trong ca làm việc không
      if (slotTime < shiftStart || slotTime >= shiftEnd) {
        continue;
      }

      // Kiểm tra slot có appointment không
      const isBusy = (shift.appointmentId || []).some((appt) => {
        const bufferTime = 15;
        const apptStart = appt.appointmentTime;
        const duration = (appt.serviceId?.estimatedDuration || 60) + bufferTime;
        const apptEnd = new Date(apptStart.getTime() + duration * 60000);
        return slotTime >= apptStart && slotTime < apptEnd;
      });

      if (isBusy) {
        busySlots.push(slot);
      }
    }

    // Lọc ra các slot rảnh
    const availableTimes = slotList.filter((slot) => {
      const slotTime = new Date(`${dateStr}T${slot}:00`);
      return (
        slotTime >= shiftStart &&
        slotTime < shiftEnd &&
        !busySlots.includes(slot)
      );
    });

    return {
      availableTimes,
      shift,
      busySlots,
    };
  },
};

export default availableTimeService;
