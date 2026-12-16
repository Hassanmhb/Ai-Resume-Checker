const mongoose=require("mongoose")

    // Schema to store logged-out / invalidated JWT tokens
    const TokenblackListSchema=new mongoose.Schema({
        token:{
     type:String,
     required:[true,"This is your token"],
        }
    }
    // Automatically track createdAt and updatedAt timestamps
    ,{timestamps:true}
)
// Compile Mongoose model for blacklisted tokens
const blackListModel=mongoose.model("blakListModel",TokenblackListSchema)
module.exports=blackListModel