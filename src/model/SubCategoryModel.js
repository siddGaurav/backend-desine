import mongoose from "mongoose";
import { COLLECTION } from "../db/collection.js";
import subCounter from "../catCounter/subcat.js";

const subCatModel = new mongoose.Schema({
  sub_cat_id: { type: Number },
  sub_cat_title: { type: String },
  cat_id: { type: String },
  sub_cat_name: { type: String,unique:true },
  sub_cat_image: { type: String },
  sub_cat_meta: { type: String }
});

subCatModel.pre("save", async function (next) {
  if (this.isNew) {
    const subcounter = await subCounter.findByIdAndUpdate(
      { _id: "sub_cat_id" },        //  counter ka unique naam
      { $inc: { seq: 1 } },            //  +1 increment
      { new: true, upsert: true }      // create if not exists
    );
    this.sub_cat_id = subcounter.seq;
  }
  next();
});

const SubCatDbres = mongoose.model(COLLECTION.ex_subCategory, subCatModel);
export default SubCatDbres;
