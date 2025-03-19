import adminController from "../controllers/adminController.js";
import express from "express";

const router = express.Router();

//Add Admin
router.post("/add", adminController.addAdmin);

export default router;
