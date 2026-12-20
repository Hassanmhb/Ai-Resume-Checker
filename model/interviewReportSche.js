const mongoose = require('mongoose');


const technicalQuestionSchema=new mongoose.Schema({
    question:{
        type:String,
        required:[true,"Technical question is required"]
    },
    intention:{
        type:String,
         required:[true,"Intention is required"]

    },
    answer:{
        type:String,
         required:[true,"Answer is required"]

    }
},
{
    _id:false
})

const behavioralQestionSchema=new mongoose.Schema({
      question:{
        type:String,
        required:[true,"Technical question is required"]
    },
    intention:{
        type:String,
         required:[true,"Intention is required"]

    },
    answer:{
        type:String,
         required:[true,"Answer is required"]

    }},
    {
     _id:false
    }
)


const skillGapRoprtsSchema=new mongoose.Schema({
    skill:{
        type:String,
        required:[true,"Skill is required"]
    },
    severity:{
        type:String,
        enum:["low","medium", "high"],
         required:[true,"severity is required"]
    }
},
{
    _id:false
})



const preparationPlansSchema=new mongoose.Schema({
    day:{
        type:String,
  required:[true,"Day is required"]
    },
    focus:{
        type:String,
          required:[true,"Focus is required"]
    },
    tasks:[{
        type:String,
          required:[true,"Tasks is required"]

    }]
})




const interviewReportsSchema=new mongoose.Schema({
    sampleJobDescription:{
        type:String,
        required:[true,"Job Description Are required"]

    },
    sampleResume:{
        type:String
    },
    sampleSelfDescription:{
        type:String
    },
    matchScore:{
        type:Number,
        min:0,
        max:100
    },
    technicalQuestion:[technicalQuestionSchema],
    behavioralQuestion:[behavioralQestionSchema],
    skillGapReports:[skillGapRoprtsSchema],
    preparationPlans:[preparationPlansSchema]
},{
    timestamps:true
}
)

const interviewReportsModel= mongoose.model("interviewReportGenerate", interviewReportsSchema)
module.exports=interviewReportsModel;