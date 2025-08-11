// models/projectModel.js
import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  budget: { type: Number, required: true },
  allocatedBudget: { type: Number, default: 0 },
  resources: [{ type: mongoose.Schema.Types.ObjectId, ref: "Resource" }],
});

export default mongoose.model("Project", projectSchema);
