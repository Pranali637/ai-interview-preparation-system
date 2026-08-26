const {startTextVoiceInterService, answerCheckUserAudio, finishUserAudioInterview}=require("../src/services/userAudio.services.js");
const { finishInterviewVoiceService } = require("../src/services/voiceInterview.services.js");

    async function startTextVoiceController(req,res){
    const {Difficulty,InterviewType,InterviewReportId}=req.body;
    const response=await startTextVoiceInterService({Difficulty,
    InterviewType,InterviewReportId,
    userId:req.user.id})

    return res.json({
        status:"success",
        response
    })
}

async function answeruserAudioController(req,res){
    const {question,answer,mockInterviewId}=req.body;
    const response=await answerCheckUserAudio({question,answer,mockInterviewId})

    return res.json({
        mas:"success",
        response
    })
}

async function finishInterviewAudio(req,res){
    const{mockInterviewId}=req.body
    const response=await finishUserAudioInterview({mockInterviewId})
    
    return res.json({
        mas:"success",
        response
    })

}

module.exports={
    startTextVoiceController,
    finishInterviewAudio,
    answeruserAudioController,
}
