import Employees from "../../models/humanResources/employees.model.js";
import baseService from "../baseService.js";
import { hashPassword } from "../../utils/passwordHash.js";

// Gọi baseService 1 lần với populateFields (nếu Employees có field 'role')
const base = baseService(Employees, { populateFields: ["role"] });

const employeesService = {
  ...base,

  createEmployee: async (employeeData) => {
    employeeData.password = await hashPassword(employeeData.password);
    return await base.create(employeeData);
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
