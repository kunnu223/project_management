// models/resourceModel.js
import mongoose from "mongoose";

const resourceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  skills: [String],
  hourlyCost: Number,
  availability: [
    {
      start: { type: Date },
      end: { type: Date }
    }
  ]
});

export default mongoose.model("Resource", resourceSchema);
