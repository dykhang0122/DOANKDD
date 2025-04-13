import Permission from "../models/humanResources/permissions.model.js";
import baseService from "./baseService.js";

const permissionsService = {
  ...baseService(Permission),

  createPermission: async (permissionData) => {
    return await Permission.create(permissionData);
  },

  updatePermission: async (id, permissionData) => {
    return await Permission.findByIdAndUpdate(id, permissionData, {
      new: true,
    });
  },
};
