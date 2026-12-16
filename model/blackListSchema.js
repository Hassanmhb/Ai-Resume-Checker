const mongoose=require("mongoose")

    const TokenblackListSchema=new mongoose.Schema({
        token:{
     type:String,
     required:[true,"This is your token"],
        }
    }
    ,{timestamps:true}
)
const blackListModel=mongoose.model("blakListModel",TokenblackListSchema)
module.exports=blackListModel