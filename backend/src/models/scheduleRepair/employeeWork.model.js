import mongoose from "mongoose";

const employeeWorkScheduleSchema = new mongoose.Schema(
  {
    staffId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Staff",
      required: true,
    },
    appointmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Appointment",
      required: true,
    },
    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    status: {
      type: String,
      enum: ["In Progress", "Completed", "Cancelled"],
      default: "In Progress",
    },
  },
  { timestamps: true }
);

const EmployeeWorkSchedule = mongoose.model(
  "EmployeeWorkSchedule",
  employeeWorkScheduleSchema
);

export default EmployeeWorkSchedule;
