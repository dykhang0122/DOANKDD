import admin from "../models/admin.js";
import baseService from "./baseService.js";
import { hashPassword } from "../utils/passwordHash.js";

const adminService = {
  ...baseService(admin),
};

export default adminService;
