const dns =require("dns")
// Override DNS resolvers in non-production environments to avoid local DNS SRV/lookup issues with MongoDB
if (process.env.NODE_ENV !== 'production') {
    dns.setServers(['8.8.8.8', '8.8.4.4']);}; 
const express=require("express")
const dotenv=require("dotenv")
const app=express()
const router=require("./routes/router")
const connectdb=require("./dbConnection/dbconn")

// Load environment variables from .env into process.env
dotenv.config()

// Initialize MongoDB database connection
connectdb()

// Parse incoming JSON request payloads
app.use(express.json())

// Mount authentication and general API routes under /route prefix
app.use("/route",router)

// Start HTTP server on configured port
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`)
})