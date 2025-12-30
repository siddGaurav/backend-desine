import mongoose from "mongoose";
import { COLLECTION } from "../db/collection.js";



const AccountScema = new mongoose.Schema({
    name: { type: String,validate:{
        validator:(v)=>{
            return /^[a-zA-Z]+([ '-][a-zA-Z]+)*$/.test(v);
        },
        message: props => `${props.value} is not a valid name!`
    },
require:[true,"Name is required"]
},
   
   email: { type: String, unique: true },
    password: {type:String},
    role:{type:String,default:"user",enum:["admin","user"]},
    validuser:{type:Boolean,default:false,enum:{values:[true,false]}}
   
},{timestamps:true})

const Accountmodel = mongoose.model(COLLECTION.signup, AccountScema)
export default Accountmodel;
