import Accountmodel from "../model/AccountModel.js"
import { generateJwtToken } from "../utiils/jwt.js"

import { comaparePassword, hashpassword } from "../utiils/uttils.js"
export async function signUp(req, res, next) {
    try {
        const { name, email, password } = req.body

        const signupDetails = {
            name: String(name),
            email: String(email),
            password: String(hashpassword(password))
        }

        const DBres = await Accountmodel.create(signupDetails)
        if (DBres) {
            res.json({
                status: "success",
                message: "Signup success"
            })
        } else {
            res.json({
                status: "feild",
                message: "Signup Feild"
            })
        }


    } catch (err) {
        res.json({
            status: "feildd",
            message: "Signup Feild",
            err: err
        })
    }
}

export async function signupGet(request,responce,next){
    try{
        const dbrs = await Accountmodel.find({},{_id:1,name:1,email:1})
        if(dbrs){
           responce.json(
            {
                status:"success",
                message:"success get accounts",
                data:dbrs
            }
           )
        }else{

        }

    }catch(err){

    }
}

export async function accountDelete(request,responce,next){
    try{
const {id} = request.params
const dbresD = await Accountmodel.findOneAndDelete({_id:id})
console.log(dbresD)
if(dbresD){
    responce.json({
        status:"success",
        message:"Account your deleted"
    })
}else{
    responce.json({
        status:"failed",
        message:"Account your is not deleted"
    })
}

    }catch(err){
responce.json({
        status:"failed",
        message:"Account your is not API deleted"
    })
    }
}















export async function signin(req, res, next) {
    try {
        const { email, password } = req.body

        const DBsignin = await Accountmodel.findOne({ email: String(email) })


        if (DBsignin) {
            if (comaparePassword(password, DBsignin.password)) {
                const payload = {
                    name: DBsignin.name,
                    id: DBsignin._id
                }
                const token = await generateJwtToken(payload)
                res.json({
                    status: "success",
                    message: "Login Successfully",
                    accessToken: token,
                    userinfo: {
                        name: DBsignin.name
                    }
                })



            } else {
                res.json({
                    status: "not match",
                    message: "password is not match"
                })
            }


        } else {
            res.json({
                status: "failed",
                message: "login failed"
            })
        }

    } catch (err) {
        res.json({
            statu: "not work api",
            message: "login invelid"
        })
    }
}



export async function singupdata(){
    try{

        const {id} =req.params
        const data = await Accountmodel.findOneAndUpdate({},{id:id})
        res.status(200).json({
            status:"success",
            msg:"your signup data is success Upgrade",
            data:data
        })

    }catch(err){
        res.status(400).json({
            status:"failed",
            msg:"your update is not work",
            err:err
        })

    }
}
