const {PDFParse}=require("pdf-parse")
const {generateInterviewReport,generateResumePDF}=require("../src/services/ai.services.js")
const interviewReportModel=require("../models/interviesReport.models.js")



async function generateInterviewController(req,res){

let resumeContent = null;
// Resume is optional
    if (req.file) {

        const parser = new PDFParse({
            data: new Uint8Array(req.file.buffer)
        });

        resumeContent = await parser.getText();
    }

const{selfDescription,jobDescription,jobRole,aim}=req.body

const interviewReportByAi=await generateInterviewReport({
    resume:resumeContent?.text || null,
    selfDescription,
    jobDescription
})

const interviewReport=await interviewReportModel.create({
    user:req.user.id,
    resume:resumeContent?.text || null,
    selfDescription,
    jobDescription,
    jobRole,
    aim,
    ...interviewReportByAi
})
return res.status(201).json({
    message:"interview report generated successfully",
    interviewReport
})
}


async function getReportById(req,res){
    const Id=req.params.interviewId;
    const report=await interviewReportModel.findById(Id)
    if(!report){
        return res.status(404).json({
            "msg":"Invalid Id"
        })
    }

    return res.status(201).json({
            "msg":"report extracted successfully ",
            report
        })
}

async function getAllInterviewReport(req,res){
    let AllInterviewReport;
    if(req.user.role==="author"){
    AllInterviewReport=await interviewReportModel.find().select("-resume -selfDescription-jobDescription -_v -technicalQuestions -jobRole -aim-behavioralQuestion -skillGaps -preparationPlan")
}
else {
    AllInterviewReport=await interviewReportModel.find({user:req.user.id}).select("-resume -selfDescription -jobDescription -jobRole -aim -_v -technicalQuestions -behavioralQuestion -skillGaps -preparationPlan")

}

return res.status(200).json({
    msg:"Interview reports fetched successfully",AllInterviewReport
})


}

// async function generateResumePDFController(req,res){
//     const id=req.params.interviewId

//     const interviewReport=await interviewReportModel.findById(id)
//     if(!interviewReport){
//         return res.status(404).json({
//             "msg":"no report found"
//         })
//     }
//     const {resume,jobDescription,selfDescription}=interviewReport

//     const pdfBuffer=await generateResumePDF({resume,jobDescription,selfDescription})

//     res.set({
//         "Content-Type":"application/pdf",
//         "Content-Disposition":`attachment;filename=resume_${id}.pdf`
//     })
//     res.send(pdfBuffer)
    
// }

module.exports={
    generateInterviewController,getReportById,
    getAllInterviewReport,
}