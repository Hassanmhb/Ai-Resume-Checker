const mongoose=require("mongoose")

// Establishes connection to MongoDB using MONGO_URI from environment variables
const connectDataBase=async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("DBCONNECTED")
    } catch (error) {
        console.log(error);
    }
}
module.exports=connectDataBase