const express=require("express")
const {generateReportController,generateInterviewReportId,getInterviewRepLoginUser}=require("../controller/interviewController")
const middlewareController=require("../middleware/authMiddleware")
const upload=require("../middleware/fileUploadMiddleware")

const interviewRouter=express.Router()

//IMPORTANT: Always keep middlewareController BEFORE upload.single("resume").
// This blocks unauthenticated users before they can upload 3MB files into server RAM
// Route: POST /api/interviewRouter/ 

interviewRouter.post("/",middlewareController,upload.single("resume"),generateReportController)


interviewRouter.get("/:interviewId",middlewareController,generateInterviewReportId)


interviewRouter.get("/",middlewareController,getInterviewRepLoginUser)

module.exports=interviewRouter