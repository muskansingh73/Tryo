import mongoose from "mongoose";
export default mongoose.model("Contact", new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  service: { type: String, default: "Web development" },
  message: { type: String, required: true, maxlength: 2000 },
}, { timestamps: true }));
