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



async function finalResult({ mockInterviewId }) {

    const response = await mockInterviewModel.findById(mockInterviewId);

    if (!response) {
        throw new Error("Invalid Mock Interview ID");
    }

    const prompt = `
You are an experienced technical interviewer evaluating a candidate's mock interview.

Your evaluation MUST be based ONLY on the candidate's actual answers.

IMPORTANT SCORING RULES:

1. An empty, null, undefined, or whitespace-only answer MUST receive a score of 0.
2. NEVER give points for an unanswered question.
3. NEVER assume what the candidate might have answered.
4. NEVER infer knowledge that is not demonstrated in the candidate's answer.
5. If ALL questions have empty answers, the overallScore MUST be 0.
6. If some questions are unanswered, those questions contribute 0 to the overall performance.
7. The overall score must reflect the candidate's demonstrated performance, not the potential of the candidate.
8. A candidate who answers poorly may receive a low score.
9. A candidate who provides no answers MUST NOT receive 1, 2, or any other positive score.
10. The score must be between 0 and 10.

INTERVIEW DETAILS:

${JSON.stringify(response.questions, null, 2)}

Evaluate the candidate using:

- Technical Knowledge
- Answer Quality
- Problem Solving
- Communication
- Consistency
- Interview Readiness

SCORING GUIDELINE:

0 = No answer / interview not attempted
1-2 = Very poor demonstrated performance
3-4 = Significant weaknesses
5 = Basic / average performance
6-7 = Good performance
8-9 = Very strong performance
10 = Exceptional performance

SPECIAL CASE:

If every candidate answer is empty, return exactly:

{
  "overallScore": 0,
  "OverAllFeedback": [
    "No answers were provided during the interview.",
    "The interview could not be meaningfully evaluated because the questions were left unanswered.",
    "Complete the interview and provide answers to each question to receive a meaningful performance score."
  ]
}

For interviews where at least one answer exists:

- Evaluate ONLY the answers that were actually provided.
- Unanswered questions receive 0.
- Do not reward unanswered questions.
- Do not assume missing answers.
- Give exactly 3 short feedback points:
  1. Strongest demonstrated area
  2. Biggest weakness
  3. One practical improvement recommendation

Return ONLY valid JSON.

Required format:

{
  "overallScore": 7,
  "OverAllFeedback": [
    "Strong understanding of ...",
    "Needs improvement in ...",
    "Practice ... to improve ..."
  ]
}

Rules for output:

- overallScore MUST be an integer from 0 to 10.
- OverAllFeedback MUST contain exactly 3 strings.
- No markdown.
- No explanation outside JSON.
`;

    try {

        const result = await ai.chat.completions.create({
            model: "openai/gpt-oss-120b",
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.1
        });

        let content = result.choices[0].message.content;

        content = content
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        const json = JSON.parse(content);

        /*
        =====================================================
        IMPORTANT SAFETY CHECK
        =====================================================
        */

        const questions = response.questions || [];

        const answeredQuestions = questions.filter(
            (q) =>
                typeof q.answer === "string" &&
                q.answer.trim().length > 0
        );

        const unansweredQuestions = questions.filter(
            (q) =>
                !q.answer ||
                typeof q.answer !== "string" ||
                q.answer.trim().length === 0
        );

        /*
        =====================================================
        IF NO QUESTIONS WERE ANSWERED
        =====================================================
        */

        if (answeredQuestions.length === 0) {

            response.overallScore = 0;

            response.OverAllFeedback = [
                "No answers were provided during the interview.",
                "The interview could not be meaningfully evaluated because the questions were left unanswered.",
                "Complete the interview and provide answers to each question to receive a meaningful performance score."
            ];

            await response.save();

            return {
                response
            };
        }

        /*
        =====================================================
        NORMAL CASE
        =====================================================
        */

        let finalScore = Number(json.overallScore);

        if (!Number.isFinite(finalScore)) {
            finalScore = 0;
        }

        /*
        Keep score between 0 and 10
        */

        finalScore = Math.max(
            0,
            Math.min(10, Math.round(finalScore))
        );

        response.overallScore = finalScore;

        response.OverAllFeedback = Array.isArray(
            json.OverAllFeedback
        )
            ? json.OverAllFeedback.slice(0, 3)
            : [];

        await response.save();

        return {
            response
        };

    } catch (error) {

        console.error(
            "Final result evaluation error:",
            error
        );

        throw error;
    }
}

module.exports={
    startInterviewService,
    answerCheckingService,
    finalResult

}