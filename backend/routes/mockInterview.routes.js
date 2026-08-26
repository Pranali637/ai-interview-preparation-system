const express=require("express")
const { authChecking } = require("../middlewares/auth.middlewares")
const {startMockInterviewController,checkingAnswerController,preparingOverallResult}=require("../controllers/mockInterview.controllers")
const router=express.Router()


router.post("/text/start",authChecking,startMockInterviewController)


router.post('/text/answer',authChecking,checkingAnswerController)

router.post("/text/finish",authChecking,preparingOverallResult)
// router.post("/text/answer",authChecking,answerMockController)
module.exports=router