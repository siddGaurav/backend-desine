import mongoose from "mongoose";
import 'dotenv/config';

const DB_URL = process.env.DB_URL
const DB_NAME = process.env.DB_NAME
mongoose.connect(`${DB_URL}${DB_NAME}`).then(()=>{
    console.log("connection successs")
}).catch((err)=>{
    console.log("connection feild",err)
})
export default mongoose;