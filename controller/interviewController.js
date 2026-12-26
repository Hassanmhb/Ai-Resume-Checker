const { PDFParse } = require('pdf-parse');
const {generateInterviewReport}=require("../services/ai.service");
const interviewReportsModel = require('../model/interviewReportSche');
const generateReportController=async (req,res)=>{
try{
  // Convert Node.js Buffer (req.file.buffer) into a standard Uint8Array byte array required by PDFParse  
const resumeContent= await new PDFParse(Uint8Array.from((req.file.buffer))).getText()

const {selfDescription,jobDescription}=req.body
const generateAiReport=await generateInterviewReport({
    resume:resumeContent.text,
    selfDescription,
    jobDescription
})


// IMPORTANT: Use .create() to actually save the document in MongoDB.
// Calling interviewReportsModel({...}) without .create() only creates an object in memory and does NOT save it to the database.
const interviewReportAiModel=await interviewReportsModel.create({
    user:req.user.id,
     resume:resumeContent.text,
    selfDescription,
    jobDescription,
    ...generateAiReport
})
res.status(201).json({message:"report generated",interviewReportAiModel})
}
catch(error){
    console.error("Error generating interview report:", error);
    res.status(503).json({message:"Failed to generate report",error:error.message})
}
}

const generateInterviewReportId=async(req,res)=>{
    const {interviewId}=req.params
    const interviewRepCheck=await interviewReportsModel.findOne({id:interviewId,user:req.user.id})

    if(!interviewRepCheck){
        return res.status(404).json({message:"interviewReport not found"})
    }

    res.status(200).json({message:"interviewReport fetch successfully",
        interviewRepCheck
    })
}
module.exports={generateReportController,generateInterviewReportId}