const OpenAI = require("openai");
const interviewReportModel = require("../../models/interviesReport.models");
const mockInterviewModel = require("../../models/MockInterview.models");
const { generateSpeech } = require("./speechToText.services");

const MAX_QUESTIONS=2;
const MIN_STOP_QUESTIONS = 1;

// const ai=new GoogleGenAI({
//     apiKey:process.env.GEMINI_GENAI_API_KEY
// })

const ai = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
});

async function startInterviewService({
        Difficulty,
        InterviewType,InterviewReportId,
        userId
})

{
//prompt for answers of text-text mode
console.log(Difficulty,
        InterviewType,InterviewReportId,
        userId);

const report = await interviewReportModel.findById(InterviewReportId)
 
if(!report){
    throw new Error("Invalid Interview ID");
}


const prompt = `
You are an experienced interviewer.

Candidate Resume:
${report.resume}

Candidate Self Description:
${report.selfDescription}

Job Description:
${report.jobDescription}

Job Role:
${report.jobRole}

Difficulty:
${Difficulty}


Generate ONLY ONE interview question.

Return ONLY JSON.

{
   "question":"..."
}
`;

const response = await ai.chat.completions.create({
    model: "openai/gpt-oss-120b",
    messages: [
        {
            role: "user",
            content: prompt
        }
    ],
    temperature: 0.3
});

const json = JSON.parse(
    response.choices[0].message.content
);

const interview=await mockInterviewModel.create({
    id:userId,
    InterviewType,
    Difficulty,
    questions:[
        {
            question:json.question
        }
    ]
})


return {
    mockInterviewId:interview._id,
    question:json.question
}
}

async function answerCheckingService
({answer,mockInterviewId,question}){

    const mockInterviewInDB=await mockInterviewModel.findById(mockInterviewId)
 if(!mockInterviewInDB){
    throw new Error("Invalid Mock Interview ID");
 }
const currentquestion= mockInterviewInDB.questions[mockInterviewInDB.questions.length-1]

// console.log("Question from frontend:");
// console.log(question);

// console.log("Question from DB:");
// console.log(currentquestion.question);

if(currentquestion.question!==question){
    throw new Error("Question mismatch");
}
const interviewAnswerData = {
    question: question,
    candidateAnswer: answer
};

const prompt = `
You are an expert technical interviewer and evaluator.

Your task is to evaluate a candidate's answer for a technical interview question.

You will receive:
1. Interview Question
2. Candidate Answer

The candidate answer can be:
- A normal text explanation
- Programming code
- SQL query
- Algorithm explanation
- Technical design explanation
- A combination of text and code

Evaluate the answer based on correctness, quality, and technical understanding.

Interview Question:
${interviewAnswerData.question}

Candidate Answer:
${JSON.stringify(interviewAnswerData.candidateAnswer)}


Analyze the candidate answer and provide:

1. correctness:
- Is the answer technically correct?
- Mention any mistakes or incorrect concepts.

2. explanation:
- How well the candidate explained the concept.
- Check clarity and completeness.

3. improvements:
- What should the candidate improve?
- Mention missing points or better approaches.

4. score:
- Give a score from 0 to 10.
- 0 means completely incorrect.
- 10 means excellent answer.


Important Instructions:
- If the answer contains code, review the logic, syntax, best practices, and possible improvements.
- Do not mark an answer wrong only because the syntax has small mistakes.
- Focus on the candidate's understanding.
- If the answer is partially correct, give partial credit.
- If the answer is empty or unrelated, give a low score.
- Return ONLY valid JSON.
- Do not add markdown.
- Do not add explanations outside JSON.


Return the response in exactly this JSON format:

{
    "correctness": "string",
    "explanation": "string",
    "improvements": "string",
    "score": number,
    "feedback": "string",
    "nextQuestion": "string"
}
`;
const response = await ai.chat.completions.create({
    model: "openai/gpt-oss-120b",
    messages: [
        {
            role: "user",
            content: prompt
        }
    ],
    temperature: 0.3
});

const json = JSON.parse(
    response.choices[0].message.content
);

 currentquestion.answer=answer;
 currentquestion.scores=json.score;
 currentquestion.feedback=json.feedback;
  
 const answeredQuestions=mockInterviewInDB.questions.length;

 
 if(answeredQuestions >= MAX_QUESTIONS){
    await mockInterviewInDB.save()

    return{
        interviewCompleted:true,
        
    }
 }


 mockInterviewInDB.questions.push({
    question:json.nextQuestion
    
 })

 await mockInterviewInDB.save()
 
 return{
    interviewCompleted:false,
    stopAllowed:answeredQuestions >= MIN_STOP_QUESTIONS,
    score:json.score,
    feedback:json.feedback,
    nextquestion:json.nextQuestion,
    nextQuestionNumber: answeredQuestions + 1,
 }
}

async function finalResult({mockInterviewId}){
    const response=await mockInterviewModel.findById(mockInterviewId)

    if(!response){
        throw new Error("Invalid Mock Interview ID");
    }
    
   const prompt = `
You are an experienced technical interviewer.

Below is the complete mock interview of a candidate.

Interview Details:
${JSON.stringify(response.questions, null, 2)}

Evaluate the candidate's overall interview performance based on:
- Quality of answers
- Technical knowledge
- Communication clarity
- Consistency across all questions
- Problem-solving ability

Generate ONLY valid JSON.

{
  "overallScore": 8,
  "OverAllFeedback": 
   [
    "Strong understanding of JavaScript and React fundamentals.",
    "Improve backend concepts such as authentication and middleware.",
    "Practice explaining concepts with more practical examples."
  ]
  
}

Rules:
- overallScore must be an integer between 0 and 10.
- OverAllFeedback must contain exactly 3 short bullet points.
- The first point should highlight the candidate's strongest area.
- The second point should mention the biggest area for improvement.
- The third point should provide a practical suggestion for future preparation.
- Do not return any text outside the JSON.
`;


const result = await ai.chat.completions.create({
    model: "openai/gpt-oss-120b",
    messages: [
        {
            role: "user",
            content: prompt
        }
    ],
    temperature: 0.3
});

let content=result.choices[0].message.content
// content=content.replace(/```json/g,"")
// .replace(/```/g,"").trim();

const json = JSON.parse(content);
console.log(json);


     response.overallScore=json.overallScore;
     response.OverAllFeedback=json.OverAllFeedback;

console.log("from service:",response);

await response.save();
return{
    response
}
}


module.exports={
    startInterviewService,
    answerCheckingService,
    finalResult

}