const mongoose=require("mongoose")

const userSchmea=new mongoose.Schema({
    username:{
        type:String,
    },
    email:{
type:String,
unique:[true,"User already exist for this Email"],
require:true
    },
    password:{
        type:String,
        unique:true
    }
})

const userModel=mongoose.model("User",userSchmea)
module.exports=userModel