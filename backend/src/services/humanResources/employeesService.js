import Employees from "../../models/humanResources/employees.model.js";
import baseService from "../baseService.js";
import EmployeeWorkRule from "../../models/repairScheduling/employeeWorkRule.model.js";
import EmployeeWork from "../../models/repairScheduling/employeeWork.model.js";
import generateTodaySchedules from "../../scripts/scheduleAutoService.js";
import { hashPassword } from "../../utils/passwordHash.js";
import mongoose from "mongoose";

// Gọi baseService 1 lần với populateFields (nếu Employees có field 'role')
const base = baseService(Employees, { populateFields: ["role"] });

const employeesService = {
  ...base,

  createEmployee: async (employeeData) => {
    employeeData.password = await hashPassword(employeeData.password);

    const employee = await base.create(employeeData);
    await EmployeeWorkRule.create({
      employeeId: employee._id,
      repeatWeekly: true,
      daysOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      startHour: "08:00",
      endHour: "17:00",
      excludedDates: [],
    });
    await generateTodaySchedules();
    return employee;
  },

  updateEmployee: async (id, newData) => {
    if (newData.firstName && newData.lastName) {
      newData.fullName =
        newData.firstName.trim() + " " + newData.lastName.trim();
    }
    if (newData.password) {
      newData.password = await hashPassword(newData.password);
    }
    return await base.update(id, newData);
  },

  changePassword: async (id, oldPassword, newPassword) => {
    return await changePasswordService(Employees).changePassword(
      id,
      oldPassword,
      newPassword
    );
  },
};

export default employeesService;
