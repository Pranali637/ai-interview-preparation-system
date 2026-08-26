const express=require("express")
const router=express.Router()
const {authChecking}=require("../middlewares/auth.middlewares")
const upload=require("../middlewares/file.middlewares.js")
const {generateInterviewController, getReportById, getAllInterviewReport}= require("../controllers/interview.controllers.js")
const { generateResumePDF } = require("../src/services/ai.services.js")


router.post("/",authChecking,upload.single("resume"),generateInterviewController)


router.get("/:interviewId",authChecking,getReportById)


router.get("/",authChecking,getAllInterviewReport)


//router.get("/resume/pdf/:interviewId",authChecking,generateResumePDF)



module.exports=router