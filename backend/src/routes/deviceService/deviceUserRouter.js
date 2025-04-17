import { Router } from "express";
import deviceUserController from "../../controllers/deviceService/deviceUserController.js";

const router = Router();
// Create a new device user
router.post("/", deviceUserController.createDeviceUser);
// Get all device users
router.get("/", deviceUserController.getDeviceUsers);
// Get a device user by ID
router.get("/:id", deviceUserController.getDeviceUserById);
// Update a device user
router.put("/:id", deviceUserController.updateDeviceUser);
// Delete a device user
router.delete("/:id", deviceUserController.deleteDeviceUser);

export default router;
