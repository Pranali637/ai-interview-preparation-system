const mockInterviewModel = require("../models/MockInterview.models");
const {InterviewerVoiceService,answerCheckingController, answerCheckAndNextQues, finishInterviewVoiceService} = require("../src/services/voiceInterview.services");

//from ai voice:
async function startAudioInterviewController(req,res){
    try{
  const {Difficulty,
        InterviewType,InterviewReportId,
        userId}=req.body;
 
       
  console.log("fromstartController");
  const result=await InterviewerVoiceService({
    Difficulty,
    InterviewType,InterviewReportId,
    userId:req.user.id
    })

   return res.status(200).json({
    success: true,
    data: result,
    audio: result.audio
});

    }catch(error){
        console.log(error.message);

        return res.status(500).json({
            success:false,
            message:error.message,
           
        });

    }
}

async function checkAnswerVoiceController(req,res){


const {question,answer,mockInterviewId}=req.body
console.log("question:",question);

const response=await answerCheckAndNextQues({question,answer,mockInterviewId})
console.log("fromAnswerController:",response);
return res.status(200).json({
    success: true,
    data: response
});
}

async function finishVoiceInterivew(req,res){
    const {mockInterviewId}=req.body;
    const result=await finishInterviewVoiceService({mockInterviewId});
    return res.status(200).json({
        success:false,
        result
    })
}

async function allMockInterviews(req,res){
    console.log(req.user);
    const mockInterviewReports = await mockInterviewModel
    .find({ id: req.user.id })
    .populate("id");

    console.log(mockInterviewReports);

    return res.json({
        "msg":"success",
        mockInterviewReports,
    })
}

async function getMockById(req,res){
    const mockInterviewId=req.params.id;
    const response=await mockInterviewModel.findById(mockInterviewId)

    return res.json({
        msg:"success",
        response
    })
}

async function getMockById(req,res){
    const mockInterviewId=req.params.id;

    const response=await mockInterviewModel.findById(mockInterviewId)

    return res.json({
        msg:"success",
        response
    })
}


module.exports={
    startAudioInterviewController,
    checkAnswerVoiceController,
    finishVoiceInterivew,
    allMockInterviews,
    getMockById
}