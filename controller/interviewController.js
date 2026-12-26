const { PDFParse } = require('pdf-parse');
const {generateInterviewReport}=require("../services/ai.service");
const interviewReportsModel = require('../model/interviewReportSche');
const generateReportController=async (req,res)=>{
try{
// Step 1: Convert Multer's raw Buffer into a Uint8Array (PDFParse requires this standard byte format)
const pdfBytes = Uint8Array.from(req.file.buffer);

// Step 2: Initialize the PDF parser with the converted bytes
const parser = new PDFParse(pdfBytes);

// Step 3: Extract readable plain text from the PDF to send to Gemini AI
const resumeContent = await parser.getText();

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


const getInterviewRepLoginUser=async(req,res)=>{
const getuserReport=await interviewReportsModel.findOne({user:req.user.id}).sort({createdAt:-1})
}
module.exports={generateReportController,generateInterviewReportId,getInterviewRepLoginUser}