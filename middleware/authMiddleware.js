const jwt =require("jsonwebtoken")
const blackListModel = require("../model/blackListSchema")

// Middleware to verify JWT token from cookies before protected routes run
const middlewareController=async(req,res,next)=>{
    // Read token from incoming request cookies
    const token=req.cookies.token
    // Stop request if no token cookie is found
    if(!token){
        return res.status(400).json({message:"token is not provided"})
    }
    try {
        const blackListCheck=await  blackListModel.findOne({token})
        if(blackListCheck){
return res.status(401).json({ message: "Token is blacklisted. Please login again." }) }


       // Verify signature and extract user payload
       const decoded=jwt.verify(token, process.env.JWT_SECRET_KEY)       // Attach decoded user data to req for downstream controllers
       req.user=decoded

       // Move on to the next middleware or route handler
       next()
    } catch (error) {
        // Reject expired or tampered tokens
        return res.status(400).json({message:"token is invalid"})
    }
}

module.exports=middlewareController