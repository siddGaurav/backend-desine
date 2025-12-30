import mongoose from "mongoose";
import { type } from "os";
import { COLLECTION } from "../db/collection.js";


const productSchema = new mongoose.Schema({
    product_name:{type:String,require:[true,"product name is required"]},
    cat_id:{type:String,require:[true,"product cat_id is required"]},
    sub_cat_id:{type:String,required:[true,"product sub_cat_id is required"]},
    product_price:{type:String,required:[true,"product name is required"]},
    product_rating:{type:String,min:1,max:5,required:true},
    product_stock:{type:String},
    product_discoun:{type:String,min:0,max:100},
    product_image:{type:String},
    product_image_2:{type:String},
    product_title:{type:String,requires:[true,'product title is required']},
    product_meta:{type:String},
    product_description:{type:String}
    
})


const productmodel = mongoose.model(COLLECTION.ex_product,productSchema)
export default productmodel;