import express from "express";
import permissionController from "../controllers/humanResources/permissionController.js";

const permissionRouter = express.Router();

// Add Permission
permissionRouter.post("/add", permissionController.addPermission);

// Delete permission
permissionRouter.delete("/delete/:id", permissionController.deletePermission);

// Get Permissions
permissionRouter.get("/", permissionController.getPermissions);

export default permissionRouter;
