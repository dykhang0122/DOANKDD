import Admin from "../../models/humanResources/admin.model.js";
import baseService from "../baseService.js";
import { hashPassword, comparePassword } from "../../utils/passwordHash.js";
import changePasswordService from "../changePasswordService.js";

const adminService = {
  ...baseService(Admin),

  createAdmin: async (adminData) => {
    adminData.fullName =
      adminData.firstName.trim() + " " + adminData.lastName.trim();
    adminData.password = await hashPassword(adminData.password);
    return await baseService(Admin).create(adminData);
  },

  updateAdmin: async (id, newData) => {
    if (newData.firstName && newData.lastName) {
      newData.fullName =
        newData.firstName.trim() + " " + newData.lastName.trim();
    }
    if (newData.password) {
      newData.password = await hashPassword(newData.password);
    }
    return await baseService(Admin).update(id, newData);
  },

  changePassword: async (id, oldPassword, newPassword) => {
    return await changePasswordService(Admin).changePassword(
      id,
      oldPassword,
      newPassword
    );
  },
};

export default adminService;
