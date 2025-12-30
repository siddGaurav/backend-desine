// counterModel.js
import mongoose from "mongoose";

const subcounterSchema = new mongoose.Schema({
  _id: { type: String, required: true }, // counter ka naam
  seq: { type: Number, default: 0 }      // sequence number
});

const subCounter = mongoose.model("subCounter", subcounterSchema);
export default subCounter;
