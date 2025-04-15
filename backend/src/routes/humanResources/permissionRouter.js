import express from "express";
import permissionController from "../../controllers/humanResources/permissionController.js";

const permissionRouter = express.Router();

// Add Permission
permissionRouter.post("/add", permissionController.addPermission);

// Get Permissions
permissionRouter.get("/", permissionController.getPermissions);

// Update Permission
permissionRouter.put("/update/:id", permissionController.updatePermission);

// Delete permission
permissionRouter.delete("/delete/:id", permissionController.deletePermission);

export default permissionRouter;
