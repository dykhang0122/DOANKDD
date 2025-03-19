import express from "express";
import EmployeeController from "../controllers/employeeController.js";

const router = express.Router();

// Add New Employee
router.post("/add", EmployeeController.addEmployee);

// Login Employee
router.post("/login", EmployeeController.loginEmployee);

// Get An Employee
router.get("/:id", EmployeeController.getEmployee);

// Get All Employees
router.get("/", EmployeeController.getAllEmployees);

// Update Employee
router.put("/:id", EmployeeController.updateEmployee);

// Delete Employee
router.delete("/:id", EmployeeController.deleteEmployee);

export default router;
