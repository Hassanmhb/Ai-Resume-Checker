const jwt =require("jsonwebtoken")

const middlewareController=(req,res,next)=>{
    const token=req.cookies.token
    if(!token){
        return res.status(400).json({message:"token is not provided"})
    }
    try {
       const decoded=jwt.verify(token, process.env.JWT_SECRET_KEY)
       req.user=decoded
       next()
    } catch (error) {
        return res.status(400).json({message:"token is invalid"})
    }
}

module.exports=middlewareController