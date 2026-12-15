const express=require("express")
const { userRegister,userLogin} = require("../controller/useReg")
const router=express.Router()

// Route: POST /route/register - Registers a new user account
router.post("/register",userRegister)

// Route: POST /route/login - Authenticates an existing user and issues a token cookie
router.post("/login",userLogin)

module.exports=router


// request of userRegister is http://localhost:3000/route/register
// request of userLogin is http://localhost:3000/route/login