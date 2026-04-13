import express from "express";
import {
    createEvent,
    getAllEvents,
    getSingleEvent
} from "../controllers/eventController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getAllEvents);
router.get("/:id", getSingleEvent);
router.post("/", protect, adminOnly, createEvent);
export default router;