require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");
const {z} =require("zod")
const { zodToJsonSchema } =require("zod-to-json-schema");
const puppeteer=require("puppeteer")


const ai=new GoogleGenAI({
    apiKey:process.env.GEMINI_GENAI_API_KEY
})
//testing
// async function invokeGeminiAi(){
//     const response=await ai.models.generateContent({
//         model:"gemini-2.5-flash",
//         contents:"Hello gemini ! Explain what is interview"
//     })
// }


// const ai = new GoogleGenAI({
//     apiKey: process.env.GEMINI_GENAI_API_KEY
// });

// async function checkModels() {
//     const models = await ai.models.list();

//     for await (const model of models) {
//         console.log(model.name);
//     }
// }

// checkModels();
//--------------------------

// /----------------------A Zod schema is written in JavaScript/TypeScript code.
const interviewReportSchema=z.object({
matchScore: z.number().describe(
  "A score between 0 and 100 indicating how well the candidate's skills, experience, education, and qualifications match the job requirements. A higher score represents a stronger overall fit for the role."
),
    technicalQuestions:z.array(z.object({
    question:z.string().describe("the technical question can be asked in interview")  ,
    intention: z.string().describe("the intension of interviewer behind asking this question"), 
    answer:z.string().describe("how to answer this question, what points to cover, what approach to take etc.")
        })).describe("technical questions taht can be asked in the interview along with their intension and how to answer them"),
    behavioralQuestion: z.array(z.object({
    question: z.string().describe(
        "the behavioral question that can be asked in an interview"
    ),
    intention: z.string().describe(
        "the interviewer's intention behind asking this behavioral question"
    ),
    answer: z.string().describe(
        "how the candidate should answer this question, including the points to cover and the recommended approach"
    )
})),
    skillGap:z.array(z.object({
       skill: z.string().describe("the skill which the candidate is lacking"),
       severity:z.enum(["low","medium","high"]).describe("The importance of the missing skill. Use 'low' for a minor or optional skill that has little impact on the candidate's suitability, 'medium' for a useful skill whose absence moderately affects the evaluation, and 'high' for a critical or essential skill whose absence significantly reduces the candidate's fit for the role."),
    })).describe("list of skill gaps in the candidate's profile along with their severity"),
    preparationPlan:z.array(z.object({
    day:z.number().describe("the day number in the preparation plan,starting from 1"),
    focus:z.string().describe("the main focus of this day int hte prepaartion plan , e.g. data structures,system design,mock Interview"),
    tasks: z.array(
      z.string().describe(
        "A specific, actionable task to complete during the day, such as solving coding problems, studying a concept, building a feature, revising notes, reading documentation, or completing a mock interview."
      ))
    })).describe(
  "A structured day-by-day interview preparation roadmap designed to help the candidate improve the skills required for the target role. Each day includes a primary focus area and a list of actionable tasks."
),
title:z.string().describe("the title of the job for which interview report is generated")

})
async function generateInterviewReport({resume,selfDescription,jobDescription}){

    const prompt = `
You are an AI interview preparation assistant.

Analyze the following candidate.

Resume:
${resume}

Self Description:
${selfDescription}

Job Description:
${jobDescription}

IMPORTANT:
- Return ONLY a JSON object.
- The JSON MUST strictly follow the provided response schema.
- Do NOT add any extra keys.
- Do NOT rename any keys.
- Populate every required field.
- Do NOT return markdown or explanations.
`;
const response=await ai.models.generateContent({
    model:"gemini-3.6-flash",
    contents:prompt,
    config:{
        responseMimeType:"application/json",
        responseSchema:zodToJsonSchema(interviewReportSchema)
//zodToJsonSchema(interviewReportSchema) converts your Zod schema into JSON Schema so Gemini can understand the exact structure and data types you expect in its JSON response
    }
})
return JSON.parse(response.text) //JSON.parse() converts that JSON string into a JavaScript object:
}
module.exports={generateInterviewReport}