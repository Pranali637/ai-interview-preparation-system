const mongoose=require("mongoose")
/**
 * job description schema
 * resulme text
 * or
 * self description
 * 
 * the things that we generated from ai
 * Matchscore:{
 *   type:Number
 * }
 * technical questions:
 * [{
 *     question:"",
 *     Intension:"",
 *     answer:"",
 *     
 * }]
 * behavioural questions:
 * [{
 *     question:"",
 *     Intension:"",
 *     answer:"",
 *     
 * }]
 * skill gaps:[{
 *   skill:"",
 *   severity:{
 *   type:string,
 *   enum:["low","medium","high"]
 * }
 * 
 * }]
 * preaparation plan:[{
 *    day:number,
 *    focus:string,
 *    tasks:[string],
 * }]
 * 
 
 */
const technicalQuestionSchema=new mongoose.Schema({
    question:{
        type:String,
        required:[true,"technical question is required"]
    },intention:{
        type:String,
        required:[true,"Intension is required"]
    },answer:{
        type:String,
        required:[true,"answer is required"]
    },
},{
        _id:false
    })


const behavioralQuestionSchema=new mongoose.Schema({
    question:{
        type:String,
        required:[true,"technical question is required"]
    },intention:{
        type:String,
        required:[true,"Intension is required"]
    },answer:{
        type:String,
        required:[true,"answer is required"]
    },
},{
        _id:false
    })

const skillGapSchema=new mongoose.Schema({
    skill:{
        type:String,
        required:[true,"skill is required"]
    },
    severity:{
        type:String,
        enum:["low","medium","high"],
        required:[true,"technical question is required"]
    }
},{
        _id:false
    })

const preparationPlanSchema=new mongoose.Schema({
    day:{
        type:String,
        required:[true,"day is required"]
    },
    focus:{
        type:String,
        required:[true,"focus is required"]
    },
    tasks:[{
        type:String,
        required:[true,"Task is required"]
    }
    ]
},{
        _id:false
    })



const interviewReportSchema=new mongoose.Schema({
    jobDescription:{
        type:String,
        required:true,

    },

    resume:{
        type:String,

    },
    selfDescription:{
        type:String,
    },
    matchScore:{
        type:Number,
        min:0,
        max:100,
    },
    technicalQuestions:[technicalQuestionSchema],
    behavioralQuestion:[behavioralQuestionSchema],
    skillGap:[skillGapSchema],
    preparationPlan:[preparationPlanSchema],
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users"
    },
    jobRole:{
        type:String,
        required:[true,"job title is required"],
    },Aim:{
        type:String,
    }
},{
    timestamps:true
})


const interviewReportModel=mongoose.model("interviewReport",interviewReportSchema)
module.exports=interviewReportModel