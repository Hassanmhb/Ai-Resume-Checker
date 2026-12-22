require("dotenv").config();

const dns =require("dns")
// Override DNS resolvers in non-production environments to avoid local DNS SRV/lookup issues with MongoDB
if (process.env.NODE_ENV !== 'production') {
    dns.setServers(['8.8.8.8', '8.8.4.4']);}; 
const express=require("express")
const app=express()
const router=require("./routes/router")
const interviewroute=require("./routes/interviewReportRoute")

const connectdb=require("./dbConnection/dbconn")
const { generateInterviewReport } = require("./services/ai.service");
const {sampleResume, sampleSelfDescription, sampleJobDescription}=require("./services/temp")
const cookieParser=require("cookie-parser")

var cors = require('cors');


// Initialize MongoDB database connection
connectdb()
generateInterviewReport ({
    resume:sampleResume,
    description:sampleSelfDescription,
    description:sampleJobDescription})
    .then((report)=>{
        console.log(JSON.stringify(report));
        
    }).catch((error)=>{
        console.log("error",error.message)
    })

// Parse incoming JSON request payloads
app.use(express.json())

// Middleware to parse cookies from incoming requests
app.use(cookieParser())


// Enable CORS for requests from the frontend application running on localhost:5173

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

// Mount authentication and general API routes under /api prefix
app.use("/api",router)
app.use("/api/interviewRouter",interviewroute)




// Start HTTP server on configured port
const port=process.env.PORT
app.listen(port,() => {
    console.log(`Server is running on port ${port}`)
})