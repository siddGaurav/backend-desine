import express from "express";
import { accountDelete, signin, signUp, signupGet } from "../controler/AccountControler.js";
import { Validate } from "../utiils/validators.js";
import authmiddleware from "../../middleware/Authmiddleware.js";
const accountrouter = express.Router()

accountrouter.post("/signup", signUp)
accountrouter.delete("/:id",accountDelete)
accountrouter.get("/signget", signupGet)



accountrouter.post("/signin", Validate.signinpValidate(), signin)


export default accountrouter;

