import express from "express";
import Admin from "../models/admin.js";

const adminController = {
  //Add Admin
  addAdmin: async (req, res) => {
    try {
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

export default adminController;
