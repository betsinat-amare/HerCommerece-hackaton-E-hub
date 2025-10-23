import mongoose from "mongoose";

const materialSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    track: { type: String, enum: ["DSA", "Frontend", "Backend"], required: true },
    fileUrl: { type: String },   // optional: PDF, docs, etc.
    imageUrl: { type: String },  // optional: image related to the material
    videoUrl: { type: String },  // optional: video related to the material
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const Material = mongoose.model("Material", materialSchema);
export default Material;
