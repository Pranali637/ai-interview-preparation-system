const express=require("express")
const {authChecking}=require("../middlewares/auth.middlewares.js")
const {startTextVoiceController,answeruserAudioController,finishInterviewAudio}=require("../controllers/userAudio.controllers.js")


const router=express.Router()

router.post("/start",authChecking,startTextVoiceController)

router.post("/answer",authChecking,answeruserAudioController)

router.post("/finish",authChecking,finishInterviewAudio)



module.exports=router