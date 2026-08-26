const mockInterviewModel = require("../../models/MockInterview.models");
const { startInterviewService, answerCheckingService, finalResult } = require("./mockInterview.services");
const { generateSpeech } = require("./speechToText.services");
const OpenAI = require("openai");

const ai = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
});

const MAX_QUESTIONS=2;
const MIN_STOP_QUESTIONS = 1;

async function InterviewerVoiceService({
    Difficulty,
    InterviewType,
    InterviewReportId,
    userId
}) {


    const result = await startInterviewService({

        Difficulty,
        InterviewType,
        InterviewReportId,
        userId

    });
  console.log("from start service:",result);
  let speech=null;
    console.log("fromservice");
    if(InterviewType=="Voice-Text" || InterviewType=="Voice-Voice" ){
    speech = await generateSpeech(
        result.question
    );
    }

console.log("from start service:",result.mockInterviewId);

    return {

        

        ...result,

        audio: speech
            ? speech.audio
            : null,

        mimeType: speech
            ? speech.mimeType
            : null

    

    };


}
 
async function answerCheckAndNextQues({
    question,
    answer,
    mockInterviewId
}) {

    console.log("from ans service:", mockInterviewId);

    const mockInterVoiceIndb =
        await mockInterviewModel.findById(mockInterviewId);

    if (!mockInterVoiceIndb) {
        throw new Error("Give correct mockInterview Id");
    }

    const currentquestion =
        mockInterVoiceIndb.questions[
            mockInterVoiceIndb.questions.length - 1
        ];

    console.log("FRONTEND QUESTION:");
    console.log(question);

    console.log("DB QUESTION:");
    console.log(currentquestion.question);

    if (currentquestion.question !== question) {
        throw new Error("Question mismatch");
    }


    // ==========================================
    // AI EVALUATION
    // ==========================================

    const interviewAnswerData = {
        question: question,
        candidateAnswer: answer
    };

    const prompt = `
You are an expert technical interviewer and evaluator.

Interview Question:
${interviewAnswerData.question}

Candidate Answer:
${JSON.stringify(interviewAnswerData.candidateAnswer)}

Evaluate the candidate's answer.

Return ONLY valid JSON:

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


    let content =
    response.choices[0].message.content;

console.log("AI raw response:", content);

content = content
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

console.log("Cleaned AI response:", content);

let json;

try {

    json = JSON.parse(content);

} catch (error) {

    console.error(
        "Failed to parse AI JSON:",
        content
    );

    throw new Error(
        "AI returned invalid JSON"
    );
}


    // ==========================================
    // SAVE CURRENT QUESTION ANSWER
    // ==========================================

    currentquestion.answer = answer;

    currentquestion.scores = json.score;

    currentquestion.feedback = json.feedback;


    console.log(
        "Saving answer:",
        currentquestion.answer
    );

    console.log(
        "Saving score:",
        currentquestion.scores
    );

    console.log(
        "Saving feedback:",
        currentquestion.feedback
    );


    // ==========================================
    // NUMBER OF ANSWERED QUESTIONS
    // ==========================================

    const answeredQuestions =
        mockInterVoiceIndb.questions.length;


    console.log(
        "Answered questions:",
        answeredQuestions
    );


    // ==========================================
    // FINAL QUESTION
    // ==========================================

    if (
        answeredQuestions >= MAX_QUESTIONS
    ) {

        await mockInterVoiceIndb.save();

        console.log(
            "FINAL QUESTION SAVED"
        );

        return {

            interviewCompleted: true,

            score: json.score,

            feedback: json.feedback

        };
    }


    // ==========================================
    // NEXT QUESTION
    // ==========================================

    mockInterVoiceIndb.questions.push({

        question: json.nextQuestion

    });


    // ==========================================
    // GENERATE AI VOICE IF REQUIRED
    // ==========================================

    let speech = null;

    if (
        mockInterVoiceIndb.InterviewType ===
        "Voice-Text" ||
        mockInterVoiceIndb.InterviewType ===
        "Voice-Voice"
    ) {

        speech =
            await generateSpeech(
                json.nextQuestion
            );
    }


    // ==========================================
    // SAVE INTERVIEW
    // ==========================================

    await mockInterVoiceIndb.save();


    console.log(
        "Question + answer saved successfully"
    );


    return {

        interviewCompleted: false,

        stopAllowed:
            answeredQuestions >= MIN_STOP_QUESTIONS,

        score: json.score,

        feedback: json.feedback,

        nextquestion: json.nextQuestion,

        audio:
            speech
                ? speech.audio
                : null,

        mimeType:
            speech
                ? speech.mimeType
                : null

    };
}

async function finishInterviewVoiceService({
    mockInterviewId
}) {

    const interview =
        await mockInterviewModel.findById(
            mockInterviewId
        );

    if (!interview) {
        throw new Error(
            "Interview not found"
        );
    }

    console.log(
        "Questions before final result:",
        interview.questions
    );

    const response =
        await finalResult({
            mockInterviewId
        });

    return {
        response
    };
}

module.exports = {
    InterviewerVoiceService,
    answerCheckAndNextQues,
    finishInterviewVoiceService
}