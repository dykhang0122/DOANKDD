import userController from "../controllers/userController.js";
import express from "express";
import { checkAccessToken } from "../middleware/authJwtMiddleware.js";
import {
  checkPermission,
  checkRole,
} from "../middleware/checkRoleMiddleware.js";
const router = express.Router();

//Register User
router.post("/register", userController.registerUser);

//Login User
router.post("/login", userController.loginUser);

//Get An User
router.get("/:id", checkAccessToken, userController.getUser);

//Get All Users
router.get(
  "/",
  checkAccessToken,
  checkRole("admin"),
  userController.getAllUsers
);

//Update User
router.put("/:id", checkAccessToken, userController.updateUser);

//Delete User
router.delete(
  "/:id",
  checkAccessToken,
  checkRole("admin"),
  userController.deleteUser
);

export default router;
