import Meeting from "../models/Meeting.js";

// Create a new meeting
export const createMeeting = async (req, res) => {
  try {
    const { title, date, description } = req.body;

    if (!title || !date || !description) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const meeting = await Meeting.create({ title, date, description });
    res.status(201).json({ success: true, meeting });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server Error" });
  }
};

// Get all meetings (optional)
export const getMeetings = async (req, res) => {
  try {
    const meetings = await Meeting.find().sort({ createdAt: -1 });
    res.status(200).json(meetings);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server Error" });
  }
};
