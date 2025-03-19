import userController from "../controllers/userController.js";
import express from "express";

const router = express.Router();

//Register User
router.post("/register", userController.registerUser);

//Login User
router.post("/login", userController.loginUser);

//Get An User
router.get("/:id", userController.getUser);

//Get All Users
router.get("/", userController.getAllUsers);

//Update User
router.put("/:id", userController.updateUser);

//Delete User
router.delete("/:id", userController.deleteUser);

export default router;
