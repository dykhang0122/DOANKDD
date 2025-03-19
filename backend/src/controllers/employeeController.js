import express from "express";
import Employees from "../models/employees.js";
import bcrypt from "bcrypt";

const EmployeeController = {
  // Add New Employee
  addEmployee: async (req, res) => {
    try {
      const { firstName, lastName, password, email, phoneNumber, address } =
        req.body;
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      const newEmployee = new Employees({
        firstName,
        lastName,
        fullName: firstName + " " + lastName,
        password: hashedPassword,
        email,
        phoneNumber,
        address,
      });

      const employees = await newEmployee.save();
      res.status(201).json(employees);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Login Employee
  loginEmployee: async (req, res) => {
    try {
      const { email, password } = req.body;
      const validEmployee = await Employees.findOne({ email: email });
      if (!validEmployee) {
        return res.status(404).json({ message: "Email not found" });
      }
      const validPassword = await bcrypt.compare(
        password,
        validEmployee.password
      );
      if (!validPassword) {
        return res.status(400).json({ message: "Invalid password" });
      }
      res.status(200).json({ message: "Login successful" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  //Get An Employee
  getEmployee: async (req, res) => {
    try {
      const employee = await Employees.findById(req.params.id);
      res.status(200).json(employee);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Get All Employees
  getAllEmployees: async (req, res) => {
    try {
      const employees = await Employees.find();
      res.status(200).json(employees);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Update Employee
  updateEmployee: async (req, res) => {
    try {
      const employee = await Employees.findById(req.params.id);
      await employee.updateOne({ $set: req.body });
      res.status(200).json({ message: "Employee updated" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Delete Employee
  deleteEmployee: async (req, res) => {
    try {
      const employee = await Employees.findByIdAndDelete(req.params.id);
      res.status(200).json({ message: "Employee deleted" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

export default EmployeeController;
