import mongoose from "mongoose";
export default mongoose.model("SeoCheck", new mongoose.Schema({
  url: String,
  score: Number,
}, { timestamps: true }));
