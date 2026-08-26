const mockInterviewModel = require("../models/MockInterview.models")
const {startInterviewService,answerCheckingService,finalResult} =require("../src/services/mockInterview.services.js")

async function startMockInterviewController
(req,res){
    try{
       
    const {Difficulty,InterviewType,InterviewReportId}=req.body

    if(!Difficulty || !InterviewType ||!InterviewReportId){
        return res.json({
            "msg":"Each field required"
        })
    }

    const mockInterview=await startInterviewService({
        Difficulty,
        InterviewType,InterviewReportId,
        userId:req.user.id
    })


    return res.status(201).json({
        success:true,
        data:mockInterview
    })
}
catch(err){
    console.log("ERROR:", err);
    console.log("MESSAGE:", err.message);
    console.log("STACK:", err.stack);
   return res.status(201).json({
        success:false,
        msg:err.message
    })}

}


async function checkingAnswerController(req,res){
    const {answer,mockInterviewId,question}=req.body
    console.log(req.body);
    
    const mockInterviewAns=await answerCheckingService({
        answer,
        mockInterviewId,
        question
    })

    return res.status(200).json({
            success:true,
            data:mockInterviewAns
        });
}


async function preparingOverallResult(req,res){
    const {mockInterviewId}=req.body
    const result=await finalResult({
        mockInterviewId
    })
    console.log("from controller:",result);
    
    return res.json({
        success:true,
        result,

    })
}
module.exports={
    startMockInterviewController,checkingAnswerController,preparingOverallResult
}