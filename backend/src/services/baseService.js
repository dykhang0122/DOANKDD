import bcrypt from "bcrypt";
import { comparePassword } from "../utils/passwordHash.js";

const baseService = (Model) => ({
  // Tạo mới một bản ghi
  create: async (data) => {
    return await new Model(data).save();
  },

  // Lấy một bản ghi theo ID
  getById: async (id) => {
    return await Model.findById(id).populate("role");
  },

  // Lấy tất cả bản ghi
  getAll: async () => {
    return await Model.find().populate("role");
  },

  // Cập nhật một bản ghi theo ID
  update: async (id, newData) => {
    return await Model.findByIdAndUpdate(id, newData, { new: true });
  },

  // Xóa một bản ghi theo ID
  delete: async (id) => {
    return await Model.findByIdAndDelete(id);
  },

  // Check password
  checkPassword: async (email, password) => {
    const user = await Model.findOne({ email: email }).select("+password");
    if (!user) {
      throw new Error("User not found");
    }
    password = password.trim();
    const validPassword = await comparePassword(password, user.password);
    if (!validPassword) {
      throw new Error("Wrong password");
    }
    if (!user && !validPassword) {
      throw new Error("User not found or wrong password");
    }
    return user;
  },
});

export default baseService;
