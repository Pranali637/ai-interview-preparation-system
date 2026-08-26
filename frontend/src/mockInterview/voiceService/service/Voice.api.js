import axios from "axios";


/*
=========================================================
AXIOS INSTANCE
=========================================================
*/

const api = axios.create({

    baseURL: "http://localhost:8000",

    withCredentials: true

});


/*
=========================================================
START VOICE INTERVIEW
=========================================================
*/

export async function startVoiceInterview({

    Difficulty,

    InterviewType,

    InterviewReportId

}) {

    try {

        const response =
            await api.post(
                "api/mock/voice/start",
                {
                    Difficulty,
                    InterviewType,
                    InterviewReportId
                }
            );

        console.log(
            response.data
        );


        return response.data;

    }
    catch (error) {

        console.error(
            "Start voice interview API error:",
            error
        );

        throw error;

    }

}


/*
=========================================================
SUBMIT USER ANSWER
=========================================================

IMPORTANT:

For user Voice answers:

Audio
   ↓
WebSocket
   ↓
Speech-to-text
   ↓
Transcript
   ↓
This function
   ↓
Backend
   ↓
AI evaluation
   ↓
MongoDB

Therefore `answer` is TEXT here.
=========================================================
*/

export async function sendAnswerToBackendVoice({

    question,

    answer,

    mockInterviewId

}) {

    try {

        console.log(
            "Sending answer to backend:"
        );

        console.log(
            "Question:",
            question
        );

        console.log(
            "Answer:",
            answer
        );

        console.log(
            "Mock Interview ID:",
            mockInterviewId
        );


        /*
        ==============================================
        IMPORTANT CHECK
        ==============================================
        */

        if (
            !answer ||
            answer.trim() === ""
        ) {

            throw new Error(
                "Cannot submit an empty answer"
            );

        }


        const response =
            await api.post(
                "api/mock/voice/answer",
                {
                    question,
                    answer,
                    mockInterviewId
                }
            );


        console.log(
            "Answer API response:"
        );

        console.log(
            response.data
        );


        /*
        Your backend currently returns:

        {
            data: {
                score,
                feedback,
                interviewCompleted,
                nextquestion,
                ...
            }
        }

        */

        return response.data.data;

    }
    catch (error) {

        console.error(
            "Send answer API error:",
            error
        );

        throw error;

    }

}


/*
=========================================================
FINISH VOICE INTERVIEW
=========================================================
*/

export async function finishInterviewVoiceApi({

    mockInterviewId

}) {

    try {

        console.log(
            "Finishing voice interview:"
        );

        console.log(
            "Mock Interview ID:",
            mockInterviewId
        );


        const response =
            await api.post(
                "api/mock/voice/finish",
                {
                    mockInterviewId
                }
            );


        console.log(
            "Finish interview API response:"
        );

        console.log(
            response.data
        );


        /*
        Backend response structure:

        response.data
            .result
                .response
                    .response

        */

        return response.data
            .result
            .response
            .response;

    }
    catch (error) {

        console.error(
            "Finish voice interview API error:",
            error
        );

        throw error;

    }

}

export async function fetchAllMocks(){
    const response=await api.get("api/mock/voice/allMockReports");
    console.log("from voice api all Mocks:",response.data.mockInterviewReports);
    
    return response.data.mockInterviewReports
      
}

export async function getMockReportId({mockInterviewId}){
    const response=await api.get(`api/mock/voice/${mockInterviewId}`)
    console.log("from voice api getbyid:",response.data);
    return response.data.response
}