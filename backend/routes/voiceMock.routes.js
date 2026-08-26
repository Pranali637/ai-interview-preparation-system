const express=require("express")
const {startAudioInterviewController,checkAnswerVoiceController, finishVoiceInterivew, allMockInterviews, getMockById} = require("../controllers/audio.controllers")
const { authChecking } = require("../middlewares/auth.middlewares")

const router=express.Router()

router.post("/start",authChecking,startAudioInterviewController)

router.post("/answer",authChecking,checkAnswerVoiceController)

router.post("/finish",authChecking,finishVoiceInterivew)
router.get("/allMockReports",authChecking,allMockInterviews)
router.get("/:id",authChecking,getMockById)
module.exports=router