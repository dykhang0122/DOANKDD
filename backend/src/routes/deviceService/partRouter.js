import express from "express";
import partController from "../../controllers/deviceService/partController.js";

const router = express.Router();

// Create a new part
router.post("/", partController.createPart);

// Get all parts
router.get("/", partController.getParts);

// Get a part by ID
router.get("/:id", partController.getPartById);

// Update a part by ID
router.put("/:id", partController.updatePart);

// Delete a part by ID
router.delete("/:id", partController.deletePart);

export default router;
