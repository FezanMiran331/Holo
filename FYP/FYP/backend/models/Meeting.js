import mongoose from "mongoose";

const MeetingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now, // automatically stores current time
  },
});

export default mongoose.models.Meeting || mongoose.model("Meeting", MeetingSchema);
