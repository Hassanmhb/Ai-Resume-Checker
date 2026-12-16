const express=require("express")
const { userRegister,userLogin,userLogout} = require("../controller/useReg")
const router=express.Router()

// Route: POST /route/register - Registers a new user account
router.post("/register",userRegister)

// Route: POST /route/login - Authenticates an existing user and issues a token cookie
router.post("/login",userLogin)


// Route: GET /route/logout - Logs out the current user and invalidates their token
router.get("/logout",userLogout)


module.exports=router


// request of userRegister is http://localhost:3000/route/register
// request of userLogin is http://localhost:3000/route/login
// request of userLogout is http://localhost:3000/route/logout
