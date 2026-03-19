import express from "express";
import { createMeeting, getMeetings } from "../controllers/meetingController.js";

const router = express.Router();

// POST /api/meetings => create a new meeting
router.post("/", createMeeting);

// GET /api/meetings => fetch all meetings
router.get("/", getMeetings);

export default router;
