import User from "../../models/humanResources/user.model.js";
import userService from "../../services/userService.js";
import { generateAccessToken, generateRefreshToken } from "../../utils/jwt.js";
import _ from "lodash";
const userController = {
  // Register User
  registerUser: async (req, res) => {
    try {
      const user = await userService.createUser(req.body);
      res.status(201).json(user);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Login User
  loginUser: async (req, res) => {
    try {
      const user = await userService.checkPassword(
        req.body.email,
        req.body.password
      );

      const accessToken = generateAccessToken({
        id: user._id,
        email: user.email,
        role: user.role,
      });

      const refreshToken = generateRefreshToken({
        id: user._id,
        email: user.email,
        role: user.role,
      });

      res
        .status(200)
        .json({ message: "Login successful", user, accessToken, refreshToken });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Get An User
  getUser: async (req, res) => {
    try {
      const user = await userService.getById(req.params.id);
      res.status(200).json(user);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Get All Users
  getAllUsers: async (req, res) => {
    try {
      const users = await userService.getAll();
      res.status(200).json(users);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Update User
  updateUser: async (req, res) => {
    try {
      const updateData = _.pick(req.body, [
        "firstName",
        "lastName",
        "fullName",
        "email",
        "password",
        "phoneNumber",
        "avatar_url",
      ]);

      const user = await userService.updateUser(req.params.id, req.body);
      res.status(200).json({ message: "User updated successfully", user });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Delete User
  deleteUser: async (req, res) => {
    try {
      const user = await userService.delete(req.params.id);
      res.status(200).json({
        message: "User deleted successfully",
        id: user._id,
        email: user.email,
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

export default userController;
