import React, {
    useContext,
    useEffect,
    useRef
} from "react";

import { VoiceContext } from "../service/voice.context";

import {
    startVoiceInterview,
    sendAnswerToBackendVoice,
    finishInterviewVoiceApi,fetchAllMocks,getMockReportId
} from "../service/Voice.api";

import useMock from "../../hooks/useMock";


const useVoice = () => {

    const context =
        useContext(VoiceContext);


    if (!context) {

        throw new Error(
            "useVoice must be used within VoiceProvider"
        );

    }


    const {
        audio,
        setAudio,

        isPlaying,
        setIsPlaying,

        isRecording,
        setIsRecording,
allMockReports, setAllMockReports,
        microphoneStatus,
        setMicrophoneStatus,
 transcriptionReady, setTranscriptionReady
    } = context;

    const socketRef =
        useRef(null);

    const mediaRecorderRef =
        useRef(null);

    const streamRef =
        useRef(null);

    /*
    This stores the question for which
    current recording is being made.
    */

    const recordingQuestionRef =
        useRef(null);

    const {
        setInterviewType,
        setMockInterviewId,

        setScore,
        setFeedback,

        setInterviewCompleted,
        setStopAllowed,

        setAnswer,
        setShowLoadingMsg,

        question,
        setQuestion,

        interviewType,
        mockInterviewId,

        stopAllowed,
        interviewCompleted,

        score,
        feedback,

        showLoadingMsg,

        loading,
        setLoading,

        setOverAllfeedback,
        setOverallScore,

        overAllfeedback,
        overallScore,

        setShowOverAllMockInterview,
        showoverAllMockInterview

    } = useMock();


    /*
    =================================================
    CONNECT WEBSOCKET
    =================================================
    */

    const connectWebSocket = () => {

        /*
        Already connected
        */

        if (
            socketRef.current &&
            (
                socketRef.current.readyState ===
                    WebSocket.OPEN ||

                socketRef.current.readyState ===
                    WebSocket.CONNECTING
            )
        ) {

            console.log(
                "WebSocket already connected/connecting"
            );

            return;

        }


        console.log(
            "Creating WebSocket..."
        );


        const socket =
            new WebSocket(
                "ws://localhost:8000/ws"
            );


        socketRef.current =
            socket;


        /*
        =================================================
        OPEN
        =================================================
        */

        socket.onopen = () => {

            console.log(
                "WebSocket CONNECTED"
            );


            setMicrophoneStatus(
                "WebSocket connected"
            );

        };


        /*
        =================================================
        MESSAGE
        =================================================
        */

        socket.onmessage =
            (event) => {

                console.log(
                    "Message from backend:",
                    event.data
                );


                let data;


                try {

                    data =
                        JSON.parse(
                            event.data
                        );

                }
                catch (error) {

                    console.error(
                        "Invalid WebSocket message:",
                        error
                    );

                    return;

                }


                /*
                ==========================================
                RECORDING STARTED
                ==========================================
                */

                if (
                    data.type ===
                    "RECORDING_STARTED"
                ) {

                    console.log(
                        "Backend confirmed recording started"
                    );

                    return;

                }


                /*
                ==========================================
                TRANSCRIPTION COMPLETE
                ==========================================
                */
if (
    data.type === "TRANSCRIPTION_COMPLETE"
) {

    console.log(
        "Transcript received:",
        data.transcript
    );

    const transcript =
        data.transcript?.trim() || "";

    /*
    ============================================
    PUT TRANSCRIPT INTO TEXTAREA
    ============================================
    */

    setAnswer(
        transcript
    );


    /*
    ============================================
    WEBSOCKET + SPEECH PROCESSING COMPLETED
    ============================================
    */

    setTranscriptionReady(
        transcript.length > 0
    );


    setMicrophoneStatus(
        "Transcription complete"
    );


    console.log(
        "Transcription ready for submission:",
        transcript.length > 0
    );

    return;
}


                /*
                ==========================================
                TRANSCRIPTION ERROR
                ==========================================
                */

                if (
                    data.type ===
                    "TRANSCRIPTION_ERROR"
                ) {

                    console.error(
                        "Transcription error:",
                        data.message
                    );


                    setMicrophoneStatus(
                        "Transcription failed"
                    );


                    alert(
                        data.message ||
                        "Speech transcription failed"
                    );


                    return;

                }

            };


        /*
        =================================================
        ERROR
        =================================================
        */

        socket.onerror =
            (error) => {

                console.error(
                    "WebSocket error:",
                    error
                );

                setMicrophoneStatus(
                    "WebSocket error"
                );

            };


        /*
        =================================================
        CLOSE
        =================================================
        */

        socket.onclose =
            () => {

                console.log(
                    "WebSocket disconnected"
                );


                if (
                    socketRef.current ===
                    socket
                ) {

                    socketRef.current =
                        null;

                }

            };

    };


    /*
    =================================================
    WAIT FOR WEBSOCKET
    =================================================
    */

    const waitForWebSocket = () => {

        return new Promise(
            (resolve, reject) => {

                /*
                Already connected
                */

                if (
                    socketRef.current &&
                    socketRef.current.readyState ===
                        WebSocket.OPEN
                ) {

                    resolve();

                    return;

                }


                /*
                Create connection
                */

                if (
                    !socketRef.current ||
                    socketRef.current.readyState ===
                        WebSocket.CLOSED
                ) {

                    connectWebSocket();

                }


                /*
                Timeout
                */

                const timeout =
                    setTimeout(
                        () => {

                            reject(
                                new Error(
                                    "WebSocket connection timeout"
                                )
                            );

                        },
                        5000
                    );


                /*
                Check connection
                */

                const checkConnection =
                    setInterval(
                        () => {

                            if (
                                socketRef.current &&
                                socketRef.current.readyState ===
                                    WebSocket.OPEN
                            ) {

                                clearInterval(
                                    checkConnection
                                );

                                clearTimeout(
                                    timeout
                                );

                                resolve();

                            }

                        },
                        100
                    );

            }
        );

    };


    /*
    =================================================
    CREATE WEBSOCKET WHEN HOOK LOADS
    =================================================
    */

    useEffect(
        () => {

            console.log(
                "Creating websocket..."
            );


            connectWebSocket();


            /*
            =========================================
            CLEANUP
            =========================================
            */

            return () => {

                console.log(
                    "Closing WebSocket..."
                );


                if (
                    socketRef.current
                ) {

                    socketRef.current.close();

                    socketRef.current =
                        null;

                }


                /*
                Stop microphone if component
                is destroyed while recording.
                */

                if (
                    streamRef.current
                ) {

                    streamRef.current
                        .getTracks()
                        .forEach(
                            track =>
                                track.stop()
                        );

                    streamRef.current =
                        null;

                }

            };

        },
        []
    );


    /*
    =================================================
    START INTERVIEW
    =================================================
    */

    const InterviewStart =
        async ({
            Difficulty,
            InterviewType,
            InterviewReportId
        }) => {

            setLoading(
                true
            );


            try {

                const response =
                    await startVoiceInterview({

                        Difficulty,

                        InterviewType,

                        InterviewReportId

                    });


                console.log(
                    "Interview start response:",
                    response
                );


                /*
                =========================================
                QUESTION
                =========================================
                */

                setQuestion(
                    response.data.question
                );


                /*
                =========================================
                AI AUDIO
                =========================================
                */

                setAudio(
                    response.data.audio
                );


                /*
                =========================================
                MOCK INTERVIEW ID
                =========================================
                */

                setMockInterviewId(
                    response.data.mockInterviewId
                );


                /*
                =========================================
                INTERVIEW TYPE
                =========================================
                */

                setInterviewType(
                    InterviewType
                );

            }
            catch (err) {

                console.error(
                    "Start interview error:",
                    err
                );


                if (
                    err.response
                ) {

                    console.log(
                        err.response.data
                    );


                    alert(
                        err.response.data.message
                    );

                }
                else if (
                    err.request
                ) {

                    alert(
                        "Unable to connect to the server"
                    );

                }
                else {

                    alert(
                        err.message
                    );

                }

            }
            finally {

                setLoading(
                    false
                );

            }

        };


    /*
    =================================================
    TEXT ANSWER VOICE
    =================================================

    This function is useful for
    Text-Voice interview.

    User types text
    ↓
    Backend
    =================================================
    */

    // const sendTextAnswerAudioToApi =
    // async ({
    //     answer,
    //     mockInterviewId,
    //     question
    // }) => {

    //     try {

    //         /*
    //         ============================================
    //         GET CURRENT ANSWER
    //         ============================================
    //         */

    //         const currentAnswer =
    //             answer?.trim() || "";


    //         console.log(
    //             "ANSWER AT SUBMIT:",
    //             currentAnswer
    //         );


    //         console.log(
    //             "QUESTION AT SUBMIT:",
    //             question
    //         );


    //         /*
    //         ============================================
    //         DON'T SUBMIT BEFORE TRANSCRIPTION
    //         ============================================
    //         */

    //         if (
    //             !transcriptionReady
    //         ) {

    //             alert(
    //                 "Please wait until speech processing is completed."
    //             );

    //             return;

    //         }


    //         /*
    //         ============================================
    //         EMPTY ANSWER CHECK
    //         ============================================
    //         */

    //         if (
    //             !currentAnswer
    //         ) {

    //             alert(
    //                 "Answer cannot be empty."
    //             );

    //             return;

    //         }


    //         setShowLoadingMsg(
    //             true
    //         );


    //         /*
    //         ============================================
    //         SEND TEXT TRANSCRIPT TO BACKEND
    //         ============================================
    //         */

    //         const response =
    //             await sendAnswerToBackendVoice({

    //                 answer:
    //                     currentAnswer,

    //                 mockInterviewId,

    //                 question

    //             });


    //         console.log(
    //             "Answer response:",
    //             response
    //         );


    //         /*
    //         ============================================
    //         SCORE
    //         ============================================
    //         */

    //         setScore(
    //             response.score
    //         );


    //         /*
    //         ============================================
    //         FEEDBACK
    //         ============================================
    //         */

    //         setFeedback(
    //             response.feedback
    //         );


    //         /*
    //         ============================================
    //         INTERVIEW STATUS
    //         ============================================
    //         */

    //         setInterviewCompleted(
    //             response.interviewCompleted
    //         );


    //         setStopAllowed(
    //             response.stopAllowed
    //         );


    //         /*
    //         ============================================
    //         NEXT QUESTION
    //         ============================================
    //         */

    //         if (
    //             response.interviewCompleted ===
    //             false
    //         ) {

    //             /*
    //             IMPORTANT:
    //             Disable submit for the new question.
    //             */

    //             setTranscriptionReady(
    //                 false
    //             );


    //             /*
    //             Clear previous answer.
    //             */

    //             setAnswer(
    //                 ""
    //             );


    //             /*
    //             Set new question.
    //             */

    //             setQuestion(
    //                 response.nextquestion
    //             );


    //             /*
    //             New AI question audio.
    //             */

    //             if (
    //                 response.audio
    //             ) {

    //                 setAudio(
    //                     response.audio
    //                 );

    //             }


    //             console.log(
    //                 "Next question:",
    //                 response.nextquestion
    //             );

    //         }


    //         /*
    //         ============================================
    //         INTERVIEW COMPLETED
    //         ============================================
    //         */

    //         if (
    //             response.interviewCompleted ===
    //             true
    //         ) {

    //             console.log(
    //                 "Interview completed"
    //             );

    //         }

    //     }
    //     catch (err) {

    //         console.error(
    //             "Submit answer error:",
    //             err
    //         );


    //         if (
    //             err.response
    //         ) {

    //             console.log(
    //                 err.response.data
    //             );


    //             alert(
    //                 err.response.data.message ||
    //                 "Error submitting answer"
    //             );

    //         }
    //         else if (
    //             err.request
    //         ) {

    //             alert(
    //                 "Unable to connect to the server"
    //             );

    //         }
    //         else {

    //             alert(
    //                 err.message
    //             );

    //         }

    //     }
    //     finally {

    //         setShowLoadingMsg(
    //             false
    //         );

    //     }

    // };


    /*
    =================================================
    START USER AUDIO RECORDING
    =================================================
    */

    const startToRecordUserAnswer =
    async () => {

        try {

            /*
            ============================================
            NEW RECORDING
            ============================================
            */

            setTranscriptionReady(
                false
            );

            /*
            Clear previous answer
            */

            setAnswer(
                ""
            );


            /*
            ============================================
            WEBSOCKET
            ============================================
            */

            console.log(
                "Preparing WebSocket..."
            );

            await waitForWebSocket();

            console.log(
                "WebSocket ready for recording"
            );


            /*
            ============================================
            MICROPHONE
            ============================================
            */

            console.log(
                "Requesting microphone..."
            );

            const stream =
                await navigator.mediaDevices
                    .getUserMedia({
                        audio: true
                    });


            console.log(
                "Microphone permission granted"
            );


            streamRef.current =
                stream;


            /*
            ============================================
            MIME TYPE
            ============================================
            */

            let mimeType =
                "audio/webm;codecs=opus";


            if (
                !MediaRecorder.isTypeSupported(
                    mimeType
                )
            ) {

                mimeType =
                    "audio/webm";

            }


            console.log(
                "Recorder MIME type:",
                mimeType
            );


            /*
            ============================================
            MEDIA RECORDER
            ============================================
            */

            const recorder =
                new MediaRecorder(
                    stream,
                    {
                        mimeType
                    }
                );


            mediaRecorderRef.current =
                recorder;


            /*
            ============================================
            RECORDING START
            ============================================
            */

            recorder.onstart =
                () => {

                    console.log(
                        "Recording started"
                    );

                    setIsRecording(
                        true
                    );

                    setMicrophoneStatus(
                        "Recording..."
                    );

                };


            /*
            ============================================
            AUDIO CHUNKS
            ============================================
            */

            recorder.ondataavailable =
                (event) => {

                    console.log(
                        "Audio chunk:",
                        event.data.size
                    );


                    if (
                        event.data.size > 0 &&
                        socketRef.current &&
                        socketRef.current.readyState ===
                            WebSocket.OPEN
                    ) {

                        socketRef.current.send(
                            event.data
                        );

                        console.log(
                            "Audio chunk sent"
                        );

                    }

                };


            /*
            ============================================
            RECORDING STOP
            ============================================
            */

            recorder.onstop =
                () => {

                    console.log(
                        "Recording stopped"
                    );


                    setIsRecording(
                        false
                    );


                    setMicrophoneStatus(
                        "Processing speech..."
                    );


                    /*
                    Stop microphone
                    */

                    if (
                        streamRef.current
                    ) {

                        streamRef.current
                            .getTracks()
                            .forEach(
                                track => {
                                    track.stop();
                                }
                            );

                        streamRef.current =
                            null;

                    }


                    /*
                    ========================================
                    TELL BACKEND TO PROCESS AUDIO
                    ========================================
                    */

                    if (
                        socketRef.current &&
                        socketRef.current.readyState ===
                            WebSocket.OPEN
                    ) {

                        socketRef.current.send(
                            JSON.stringify({
                                type:
                                    "STOP_RECORDING"
                            })
                        );


                        console.log(
                            "STOP_RECORDING sent"
                        );

                    }
                    else {

                        console.log(
                            "WebSocket closed while stopping"
                        );

                    }

                };


            /*
            ============================================
            START RECORDING MESSAGE
            ============================================
            */

            if (
                socketRef.current &&
                socketRef.current.readyState ===
                    WebSocket.OPEN
            ) {

                socketRef.current.send(
                    JSON.stringify({
                        type:
                            "START_RECORDING"
                    })
                );


                console.log(
                    "START_RECORDING sent"
                );

            }
            else {

                throw new Error(
                    "WebSocket is not connected"
                );

            }


            /*
            ============================================
            START MEDIA RECORDER
            ============================================
            */

            recorder.start(
                250
            );

        }
        catch (error) {

            console.error(
                "Microphone error:",
                error
            );


            setMicrophoneStatus(
                "Microphone error"
            );


            setTranscriptionReady(
                false
            );


            if (
                streamRef.current
            ) {

                streamRef.current
                    .getTracks()
                    .forEach(
                        track => {
                            track.stop();
                        }
                    );


                streamRef.current =
                    null;

            }

        }

    };


    /*
    =================================================
    STOP USER AUDIO RECORDING
    =================================================

    IMPORTANT:

    This function ONLY stops recording.

    It does NOT submit answer.

    Submission happens after:

    TRANSCRIPTION_COMPLETE
    =================================================
    */

   const stopUserAudioRecording =
    () => {

        const recorder =
            mediaRecorderRef.current;


        if (!recorder) {

            console.log(
                "No recorder found"
            );

            return;

        }


        if (
            recorder.state ===
            "recording"
        ) {

            console.log(
                "Stopping recorder..."
            );


            /*
            IMPORTANT:
            Transcript is not ready yet.
            */

            setTranscriptionReady(
                false
            );


            setMicrophoneStatus(
                "Processing speech..."
            );


            recorder.stop();

        }
        else {

            console.log(
                "Recorder is not recording"
            );

        }

    };
    /*
    =================================================
    SUBMIT TRANSCRIBED AUDIO ANSWER
    =================================================

    IMPORTANT:

    `answer` here is TEXT.

    Audio has already been converted
    to text by the WebSocket backend.
    =================================================
    */

    const sendTextAnswerAudioToApi =
        async ({
            answer,
            mockInterviewId,
            question
        }) => {

            try {

                setShowLoadingMsg(
                    true
                );


                console.log(
                    "================================="
                );

                console.log(
                    "Submitting transcribed answer"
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

                console.log(
                    "================================="
                );


                /*
                =========================================
                IMPORTANT EMPTY ANSWER CHECK
                =========================================
                */

                if (
                    !answer ||
                    answer.trim() === ""
                ) {

                    console.error(
                        "Answer is empty. Not submitting."
                    );


                    setMicrophoneStatus(
                        "No answer detected"
                    );


                    return;

                }


                /*
                =========================================
                SEND TO BACKEND
                =========================================
                */

                const response =
                    await sendAnswerToBackendVoice({

                        answer,

                        mockInterviewId,

                        question

                    });


                console.log(
                    "Answer response:",
                    response
                );


                /*
                =========================================
                SCORE
                =========================================
                */

                setScore(
                    response.score
                );


                /*
                =========================================
                FEEDBACK
                =========================================
                */

                setFeedback(
                    response.feedback
                );


                /*
                =========================================
                INTERVIEW STATUS
                =========================================
                */

                setInterviewCompleted(
                    response.interviewCompleted
                );


                setStopAllowed(
                    response.stopAllowed
                );


                /*
                =========================================
                NEXT QUESTION AUDIO
                =========================================
                */

                if (
                    response.audio
                ) {

                    setAudio(
                        response.audio
                    );

                }


                /*
                =========================================
                INTERVIEW COMPLETED
                =========================================
                */

                if (
                    response.interviewCompleted ===
                    true
                ) {

                    console.log(
                        "Interview completed"
                    );


                    /*
                    Keep the final answer in textarea
                    */

                    return;

                }


                /*
                =========================================
                NEXT QUESTION
                =========================================
                */

                if (
                    response.interviewCompleted ===
                    false
                ) {

                    console.log(
                        "Next question:",
                        response.nextquestion
                    );


                    /*
                    First clear answer
                    */

                    setAnswer(
                        ""
                    );


                    /*
                    Clear old recording question
                    */

                    recordingQuestionRef.current =
                        null;


                    /*
                    Then set next question
                    */

                    setQuestion(
                        response.nextquestion
                    );


                    setMicrophoneStatus(
                        "Ready for next answer"
                    );

                }

            }
            catch (err) {

                console.error(
                    "Submit audio answer error:",
                    err
                );


                if (
                    err.response
                ) {

                    console.log(
                        err.response.data
                    );


                    alert(
                        err.response.data.message
                    );

                }
                else if (
                    err.request
                ) {

                    alert(
                        "Unable to connect to the server"
                    );

                }
                else {

                    alert(
                        err.message
                    );

                }

            }
            finally {

                setShowLoadingMsg(
                    false
                );

            }

        };


    /*
    =================================================
    FINISH INTERVIEW
    =================================================
    */

    const finishVoiceInterview =
        async ({
            mockInterviewId
        }) => {

            try {

                setLoading(
                    true
                );


                console.log(
                    "Finishing voice interview:",
                    mockInterviewId
                );


                const response =
                    await finishInterviewVoiceApi({

                        mockInterviewId

                    });


                console.log(
                    "Finish interview response:",
                    response
                );


                /*
                =========================================
                OVERALL FEEDBACK
                =========================================
                */

                setOverAllfeedback(
                    response.OverAllFeedback
                );


                /*
                =========================================
                OVERALL SCORE
                =========================================
                */

                setOverallScore(
                    response.overallScore
                );


                /*
                =========================================
                COMPLETE RESULT
                =========================================
                */

                setShowOverAllMockInterview(
                    response
                );

            }
            catch (err) {

                console.error(
                    "Finish interview error:",
                    err
                );


                if (
                    err.response
                ) {

                    console.log(
                        err.response.data
                    );


                    alert(
                        err.response.data.message
                    );

                }
                else if (
                    err.request
                ) {

                    alert(
                        "Unable to connect to the server"
                    );

                }
                else {

                    alert(
                        err.message
                    );

                }

            }
            finally {

                setLoading(
                    false
                );

            }

        };


    const allMockReportsfromApi = async () => {
    try {
        setLoading(true);

        console.log("🔥 Calling fetchAllMocks...");

        const response = await fetchAllMocks();

        console.log("🔥 Response received:");
        console.log(response);

        setAllMockReports(response);

    } catch (err) {
        console.error("❌ Error in allMockReportsfromApi:");
        console.error(err);
        throw err; // important
    } finally {
        setLoading(false);
    }
};
const getMockReportById=async({mockInterviewId})=>{
  try{
    setLoading(true)
    const response=await getMockReportId({mockInterviewId})
    setShowOverAllMockInterview(response)
    console.log("from usevoice getbyid:",response);
  }catch(err){
    console.log(err.message);
    
  }finally{
    setLoading(false)
  }
}

    return {
        audio,
        setAudio,
        isPlaying,
        setIsPlaying,

        isRecording,
        setIsRecording,
allMockReports, setAllMockReports,
        microphoneStatus,
        setMicrophoneStatus,
        loading,
        setLoading,

        showLoadingMsg,
        setShowLoadingMsg,
        InterviewStart,

        question,
        setQuestion,

        interviewType,

        mockInterviewId,

        interviewCompleted,

        stopAllowed,
        score,
        setScore,

        feedback,
        setFeedback,

        setAnswer,
        overAllfeedback,
        overallScore,

        setOverallScore,
        setOverAllfeedback,

        showoverAllMockInterview,
        setShowOverAllMockInterview,
        transcriptionReady, setTranscriptionReady,
        startToRecordUserAnswer,

        stopUserAudioRecording,

        sendTextAnswerAudioToApi,

        finishVoiceInterview,
        allMockReportsfromApi,
          getMockReportById
    };

};


export default useVoice;