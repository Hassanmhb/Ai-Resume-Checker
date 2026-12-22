const express=require("express")
const {generateInterviewReport}=require("../controller/interviewController")
const interviewRouter=express.Router()

interviewRouter.post("/",generateInterviewReport)

module.exports=interviewRouter