import User from "../../models/humanResources/user.model.js";
import baseService from "../baseService.js";
import { hashPassword } from "../../utils/passwordHash.js";

const userService = {
  ...baseService(User),

  createUser: async (userData) => {
    userData.fullName =
      userData.firstName.trim() + " " + userData.lastName.trim();
    userData.password = await hashPassword(userData.password);
    return await baseService(User).create(userData);
  },

  updateUser: async (id, newData) => {
    if (newData.firstName && newData.lastName) {
      newData.fullName =
        newData.firstName.trim() + " " + newData.lastName.trim();
    }
    if (newData.password) {
      newData.password = await hashPassword(newData.password);
    }
    return await baseService(User).update(id, newData);
  },

  changePassword: async (id, oldPassword, newPassword) => {
    return await changePasswordService(User).changePassword(
      id,
      oldPassword,
      newPassword
    );
  },
};

export default userService;
