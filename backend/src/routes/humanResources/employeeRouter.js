import express from "express";
import EmployeeController from "../../controllers/humanResources/employeeController.js";
import { checkAccessToken } from "../../middleware/authJwtMiddleware.js";
import { checkRole } from "../../middleware/checkRoleMiddleware.js";

const router = express.Router();

// Add New Employee
router.post(
  "/add",
  checkAccessToken,
  checkRole("admin"),
  EmployeeController.addEmployee
);

// Login Employee
router.post("/login", EmployeeController.loginEmployee);

// Get An Employee
router.get("/:id", checkAccessToken, EmployeeController.getEmployee);

// Get All Employees
router.get(
  "/",
  checkAccessToken,
  checkRole("admin"),
  EmployeeController.getAllEmployees
);

// Update Employee
router.put("/:id", checkAccessToken, EmployeeController.updateEmployee);

// Delete Employee
router.delete(
  "/:id",
  checkAccessToken,
  checkRole("admin"),
  EmployeeController.deleteEmployee
);

// Change Password
router.put(
  "/:id/password",
  checkAccessToken,
  EmployeeController.changePassword
);

export default router;
