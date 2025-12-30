// counterModel.js
import mongoose from "mongoose";

const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true }, // counter ka naam
  seq: { type: Number, default: 0 }      // sequence number
});

const Counter = mongoose.model("Counter", counterSchema);
export default Counter;
