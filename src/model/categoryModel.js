import mongoose from "mongoose";
import { type } from "os";
import { COLLECTION } from "../db/collection.js";
import { timeStamp } from "console";
import Counter from "../catCounter/catCounter.js";
// import Counter from "../catCounter/catCounter.js";


const CatModel = new mongoose.Schema({
    cat_id:{type:Number},
    category_name:{type:String,unique:true},
    category_title:{type:String},
    category_image:{type:String},
    category_meta:{type:String}
},
{timestamps:true}
)

 CatModel.pre("save", async function (next) {
  if (this.isNew) {
    const counter = await Counter.findByIdAndUpdate(
      { _id: "categoryId" },      // counter ka naam
      { $inc: { seq: 1 } },       // +1 increment
      { new: true, upsert: true } // agar counter nahi hai to create karo
    );
    this.cat_id = counter.seq;
  }
  next();
});

const catmodelSchema = mongoose.model(COLLECTION.ex_category,CatModel)
export default catmodelSchema;