const express=require("express")
const { userRegister,userLogin,userLogout,userGetMe} = require("../controller/useReg")
const authMiddleware=require("../middleware/authMiddleware")
const router=express.Router()

// Route: POST /api/register - Registers a new user account
router.post("/register",userRegister)

// Route: POST /api/login - Authenticates an existing user and issues a token cookie
router.post("/login",userLogin)


// Route: GET /api/logout - Logs out the current user and invalidates their token
router.get("/logout",userLogout)


// Route: GET /api/userGetMe - Gets the information of the authenticated user
router.get("/userGetMe",authMiddleware,userGetMe)



module.exports=router


// request of userRegister is http://localhost:3000/api/register
// request of userLogin is http://localhost:3000/api/login
// request of userLogout is http://localhost:3000/api/logout
// request of userGetMe is http://localhost:3000/api/userGetMe
