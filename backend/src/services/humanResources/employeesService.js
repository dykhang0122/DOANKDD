import Employees from "../../models/humanResources/employees.model.js";
import baseService from "../baseService.js";
import { hashPassword } from "../../utils/passwordHash.js";

const employeesService = {
  ...baseService(Employees),

  createEmployee: async (employeeData) => {
    employeeData.password = await hashPassword(employeeData.password);
    return await baseService(Employees).create(employeeData);
  },

  updateEmployee: async (id, newData) => {
    if (newData.firstName && newData.lastName) {
      newData.fullName =
        newData.firstName.trim() + " " + newData.lastName.trim();
    }
    if (newData.password) {
      newData.password = await hashPassword(newData.password);
    }
    return await baseService(Employees).update(id, newData);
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
