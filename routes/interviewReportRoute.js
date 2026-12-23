const express=require("express")
const {generateReportController}=require("../controller/interviewController")
const middlewareController=require("../middleware/authMiddleware")
const upload=require("../middleware/fileUploadMiddleware")

const interviewRouter=express.Router()
// middlewareController if user login then it will pass upload function for pdf which will come pdf format 
// Route: POST /api/interviewRouter/ - Logs out the current user and invalidates their token

interviewRouter.post("/",middlewareController,upload.single("resume"),generateReportController)

module.exports=interviewRouter