const { PDFParse } = require('pdf-parse');
const {generateInterviewReport}=require("../services/ai.service");
const interviewReportsModel = require('../model/interviewReportSche');
const generateReportController=async (req,res)=>{

const resumeContent= await new PDFParse(Uint8Array.from((req.file.buffer))).getText()

const {selfDescription,jobDescription}=req.body
const generateAiReport=await generateInterviewReport({
    resume:resumeContent.text,
    selfDescription,
    jobDescription
})
const interviewReportAiModel=await interviewReportsModel({
    user:req.user.id,
     resume:resumeContent.text,
    selfDescription,
    jobDescription,
    ...generateAiReport
})
res.status(201).json({message:"report generated",interviewReportAiModel})
}

module.exports={generateReportController}