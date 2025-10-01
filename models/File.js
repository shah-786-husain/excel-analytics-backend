import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    fileName: { type: String, required: true },
    data: { type: Array }, // Parsed Excel data
    chartType: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("File", fileSchema);
