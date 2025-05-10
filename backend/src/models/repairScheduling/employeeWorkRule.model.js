import mongoose from "mongoose";

const employeeWorkRuleSchema = new mongoose.Schema(
  {
    employeeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employees",
      required: true,
    },
    repeatWeekly: { type: Boolean, default: true },
    daysOfWeek: [
      {
        type: String,
        enum: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        required: true,
      },
    ],
    startHour: { type: String, required: true },
    endHour: { type: String, required: true },
    excludedDates: [{ type: Date }],
  },
  { timestamps: true }
);

const EmployeeWorkRule = mongoose.model(
  "EmployeeWorkRule",
  employeeWorkRuleSchema
);

export default EmployeeWorkRule;
