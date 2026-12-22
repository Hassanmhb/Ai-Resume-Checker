const mongoose=require("mongoose")

// Define Mongoose schema for application users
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
        unique:true,
        require:true
    }
})

// Compile and export the User model
const userModel=mongoose.model("User",userSchmea)

module.exports=userModel