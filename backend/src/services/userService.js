import User from "../models/user.js";
import baseService from "./baseService.js";
import { hashPassword } from "../utils/passwordHash.js";

const userService = {
  ...baseService(User),

  createUser: async (userData) => {
    userData.fullName =
      userData.firstName.trim() + " " + userData.lastName.trim();
    userData.password = await hashPassword(userData.password);
    return await baseService(User).create(userData);
  },

  updateUser: async (id, newData) => {
    if (newData.password) {
      newData.password = await hashPassword(newData.password);
    }
    return await baseService(User).update(id, newData);
  },
};

export default userService;
