const mongoose=require("mongoose")
const mockInterviewSchema=new mongoose.Schema({
    InterviewType:{
        type:String,
        enum:["Text-Text","Text-Voice","Voice-Text","Voice-Voice"],
        required:true
    },
   
    Difficulty:{
        type:String,
        enum:["easy","medium","hard"],
        required:true
    },
    questions:[{
        question:{
            type:String,
            required:true
        },
        answer:{
            type:String,
            default:""
        },
        scores:{
            type:Number,
            default:0
        },
        feedback:{
            type:String,
            default:""
        }
    }],
    overallScore:{
             type:Number,
            default:0
    },
    OverAllFeedback:{
            type:[String],
            required:true,
            default:""
    },
    createdAt:{
        type:Date,
        default:Date.now
    },
    id:{
       type:mongoose.Schema.Types.ObjectId,
       ref:"user"
    }


})

const mockInterviewModel=mongoose.model("mockInterviewModel",mockInterviewSchema)
module.exports=mockInterviewModel