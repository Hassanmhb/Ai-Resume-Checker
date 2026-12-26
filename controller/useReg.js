const bcrypt=require("bcryptjs")
const jwt = require('jsonwebtoken')
const userModel = require('../model/userSchema')
const blackListModel = require("../model/blackListSchema")

// Handles new user registration, password hashing, and JWT cookie issuance
const userRegister=async(req,res)=>{
  try{
    const {username,email,password}=req.body
    // Validate required input fields
    if (!username||!email||!password) {
        return res.status(400).json({message:"Please enter your name and email"})
    }

    // Prevent duplicate registrations for the same email
    const isUserExist=await userModel.findOne({email})
    if (isUserExist) {
        return res.status(400).json({message:"User already exists"})
    }

// Hash plain-text password before persisting to database
const hashPassword=await bcrypt.hash(password,12)
    const user=await userModel.create({
        username,
        email,
        password:hashPassword
    })

// Sign JWT payload valid for 1 days
const token=await jwt.sign(
    {id:user.id,name:user.username,email:user.email},
    process.env.JWT_SECRET_KEY,
    {expiresIn:"1d"}
)
res.cookie("token",token,{
  httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 24 * 60 * 60 * 1000
})

return res.status(201).json({message:"user register successfull",user:{id:user.id,user:user.username,email:user.email}})
}
catch(error){
  console.error("Login error:", error);
    return res.status(500).json({ message: "Internal server error during login" });
  }

}

// Handles user sign-in by verifying credentials and setting auth cookie
const userLogin=async(req,res)=>{
  try{
    const{email,password}=req.body

    // Ensure both email and password are provided
    if (!email||!password) {
        return res.status(400).json({message:"Please enter your email and password"})
    }

    // Look up user record by email
    const user=await userModel.findOne({email})
    if (!user) {
   return res.status(401).json({message:"Invalid email or password"})
    }

    // Compare submitted password against stored bcrypt hash
    const matchPassword=await bcrypt.compare(password,user.password)
     if (!matchPassword) {
       return res.status(401).json({message:" Invalid email or password"})
     }

     // Issue 1-day JWT token upon successful authentication
     const token=await jwt.sign(
        {id:user.id,email:user.email},
        process.env.JWT_SECRET_KEY,
       { expiresIn:"1d"}
     )
     res.cookie("token",token,{
      httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 24 * 60 * 60 * 1000
     })

return res.status(200).json({message:"user Login successfull",user:{id:user.id,email:user.email}})
    }
    catch(error){
      console.error("GetMe error:", error);
    return res.status(500).json({ message: "Failed to fetch user details" })
    }
}

const userLogout = async (req, res) => {
  try {
    const token = req.cookies.token;

    if (token) {
      await blackListModel.create({ token });
    }

    res.clearCookie("token");
    return res.status(200).json({ message: "User logout Successfully" });
  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({ message: "Logout failed" });
  }
};
// Get the current details user logged in using the JWT token from the cookie. If the user is authenticated, return their details; otherwise, return an error message.
const userGetMe=async(req,res)=>{ 
  try {
  const user=await userModel.findById(req.user.id)

res.status(200).json({message:"user details fetched successfully",
  user:{id:user.id,username:user.username,email:user.email}}) 

}
catch(error){
  console.error("GetMe error:", error);
    return res.status(500).json({ message: "Failed to fetch user details" })
}
}
module.exports={userRegister,userLogin,userLogout,userGetMe}