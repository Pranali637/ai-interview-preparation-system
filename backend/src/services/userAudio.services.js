const {
    startInterviewService,
    answerCheckingService,
    finalResult
} = require("./mockInterview.services");


async function startTextVoiceInterService({
    Difficulty,
    InterviewType,
    InterviewReportId,
    userId
}) {

    const response = await startInterviewService({
        Difficulty,
        InterviewType,
        InterviewReportId,
        userId
    });

    return {
        response
    };
}


async function answerCheckUserAudio({
    question,
    answer,
    mockInterviewId
}) {

    const response = await answerCheckingService({
        question,
        answer,
        mockInterviewId
    });

    return {
        response
    };
}


async function finishUserAudioInterview({
    mockInterviewId
}) {

    const response = await finalResult({
        mockInterviewId
    });

    return {
        response
    };
}


module.exports = {
    startTextVoiceInterService,
    answerCheckUserAudio,
    finishUserAudioInterview
};