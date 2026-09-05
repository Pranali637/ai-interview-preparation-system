import React, {
    useEffect,
    useRef,
    useState
} from "react";

import { useNavigate } from "react-router-dom";

import "../style/QuestionAnswer.css";

import useVoice from "../hooks/useVoice";

import useMock from "../../hooks/useMock";


const QuestionAnswerAudio = () => {

    /*
    ============================================================
    MOCK INTERVIEW STATE
    ============================================================
    */

    const {
        mockInterviewId,
        answer,
        stopAllowed,
        score,
        feedback,
        interviewCompleted,
        showLoadingMsg,
        question,
        setAnswer,
        interviewType
    } = useMock();


    /*
    ============================================================
    VOICE STATE
    ============================================================
    */

    const {
        audio,
        loading,

        finishVoiceInterview,

        startToRecordUserAnswer,
        stopUserAudioRecording,

        isRecording,

        transcriptionReady,

        sendTextAnswerAudioToApi
    } = useVoice();


    /*
    ============================================================
    NAVIGATION
    ============================================================
    */

    const navigate = useNavigate();


    /*
    ============================================================
    LOCAL STATE
    ============================================================
    */

    const [
        showInterviewCompleteMsg,
        setShowInterviewCompleteMsg
    ] = useState(false);


    const [
        isSpeaking,
        setIsSpeaking
    ] = useState(false);


    const [
        countDown,
        setCountDown
    ] = useState(4);


    /*
    ============================================================
    AUDIO REFERENCES
    ============================================================
    */

    const audioRef = useRef(null);

    const audioURLRef = useRef(null);


    /*
    ============================================================
    INTERVIEW MODES
    ============================================================
    */

    const isVoiceText =
        interviewType === "Voice-Text";

    const isTextVoice =
        interviewType === "Text-Voice";

    const isVoiceVoice =
        interviewType === "Voice-Voice";


    /*
    AI QUESTION SHOULD BE SPOKEN FOR:

    Voice-Text
    Voice-Voice
    */

    const aiQuestionIsVoice =
        isVoiceText || isVoiceVoice;


    /*
    USER ANSWER SHOULD BE RECORDED FOR:

    Text-Voice
    Voice-Voice
    */

    const userAnswerIsVoice =
        isTextVoice || isVoiceVoice;


    /*
    ============================================================
    DEBUG STATE
    ============================================================
    */

    useEffect(() => {

        console.log(
            "========================================"
        );

        console.log(
            "QUESTION ANSWER PAGE STATE"
        );

        console.log(
            "Interview Type:",
            interviewType
        );

        console.log(
            "Question:",
            question
        );

        console.log(
            "Audio Exists:",
            !!audio
        );

        console.log(
            "Audio Base64 Length:",
            audio?.length
        );

        console.log(
            "Mock Interview ID:",
            mockInterviewId
        );

        console.log(
            "AI Question Voice:",
            aiQuestionIsVoice
        );

        console.log(
            "User Answer Voice:",
            userAnswerIsVoice
        );

        console.log(
            "========================================"
        );

    }, [
        interviewType,
        question,
        audio,
        mockInterviewId,
        aiQuestionIsVoice,
        userAnswerIsVoice
    ]);


    /*
    ============================================================
    BASE64 → BLOB
    ============================================================
    */

    const base64ToBlob = (
        base64,
        mimeType = "audio/wav"
    ) => {

        try {

            /*
            If backend sends:

            data:audio/wav;base64,XXXX

            remove the prefix.
            */

            if (
                base64.includes(",")
            ) {

                base64 =
                    base64.split(",")[1];

            }


            /*
            Decode Base64
            */

            const byteCharacters =
                window.atob(base64);


            /*
            Chunking avoids creating
            one extremely large array.
            */

            const sliceSize = 1024;

            const byteArrays = [];


            for (
                let offset = 0;
                offset < byteCharacters.length;
                offset += sliceSize
            ) {

                const slice =
                    byteCharacters.slice(
                        offset,
                        offset + sliceSize
                    );


                const byteNumbers =
                    new Array(slice.length);


                for (
                    let i = 0;
                    i < slice.length;
                    i++
                ) {

                    byteNumbers[i] =
                        slice.charCodeAt(i);

                }


                const byteArray =
                    new Uint8Array(
                        byteNumbers
                    );


                byteArrays.push(
                    byteArray
                );

            }


            return new Blob(
                byteArrays,
                {
                    type: mimeType
                }
            );

        }
        catch (error) {

            console.error(
                "❌ Base64 → Blob conversion failed:",
                error
            );

            return null;

        }

    };


    /*
    ============================================================
    CREATE + PLAY AI QUESTION AUDIO
    ============================================================

    IMPORTANT:

    AI VOICE IS REQUIRED FOR:

    Voice-Text
    Voice-Voice

    NOT:

    Text-Text
    Text-Voice
    ============================================================
    */

    useEffect(() => {

        /*
        No audio received
        */

        if (!audio) {

            console.log(
                "No AI audio received."
            );

            return;

        }


        /*
        Ignore audio for modes
        where AI question is text.
        */

        if (!aiQuestionIsVoice) {

            console.log(
                "AI audio ignored for:",
                interviewType
            );

            return;

        }


        console.log(
            "========================================"
        );

        console.log(
            "🎙 AI AUDIO RECEIVED"
        );

        console.log(
            "Interview Type:",
            interviewType
        );

        console.log(
            "Question:",
            question
        );

        console.log(
            "Base64 length:",
            audio.length
        );

        console.log(
            "========================================"
        );


        let player = null;

        let timer = null;


        try {

            /*
            ====================================================
            CREATE WAV BLOB
            ====================================================
            */

            const audioBlob =
                base64ToBlob(
                    audio,
                    "audio/wav"
                );


            if (!audioBlob) {

                console.error(
                    "❌ Audio Blob creation failed"
                );

                return;

            }


            console.log(
                "Audio Blob size:",
                audioBlob.size
            );


            /*
            ====================================================
            REMOVE PREVIOUS OBJECT URL
            ====================================================
            */

            if (
                audioURLRef.current
            ) {

                URL.revokeObjectURL(
                    audioURLRef.current
                );

                audioURLRef.current =
                    null;

            }


            /*
            ====================================================
            STOP PREVIOUS AUDIO
            ====================================================
            */

            if (
                audioRef.current
            ) {

                audioRef.current.pause();

                audioRef.current.currentTime =
                    0;

                audioRef.current =
                    null;

            }


            /*
            ====================================================
            CREATE OBJECT URL
            ====================================================
            */

            const audioURL =
                URL.createObjectURL(
                    audioBlob
                );


            audioURLRef.current =
                audioURL;


            console.log(
                "Audio URL created:",
                audioURL
            );


            /*
            ====================================================
            CREATE AUDIO PLAYER
            ====================================================
            */

            player =
                new Audio(
                    audioURL
                );


            player.preload =
                "auto";


            /*
            ====================================================
            AUDIO LOADED
            ====================================================
            */

            player.onloadeddata = () => {

                console.log(
                    "✅ AI audio loaded successfully"
                );

            };


            /*
            ====================================================
            AUDIO PLAY STARTED
            ====================================================
            */

            player.onplay = () => {

                console.log(
                    "🔊 AI AUDIO STARTED"
                );

                setIsSpeaking(
                    true
                );

            };


            /*
            ====================================================
            AUDIO ENDED
            ====================================================
            */

            player.onended = () => {

                console.log(
                    "🔊 AI AUDIO ENDED"
                );

                setIsSpeaking(
                    false
                );

            };


            /*
            ====================================================
            AUDIO ERROR
            ====================================================
            */

            player.onerror = (event) => {

                console.error(
                    "❌ AUDIO PLAYBACK ERROR:",
                    event
                );

                console.error(
                    "Audio element:",
                    player
                );

                setIsSpeaking(
                    false
                );

            };


            audioRef.current =
                player;


            /*
            ====================================================
            COUNTDOWN
            ====================================================
            */

            let count = 4;

            setCountDown(
                4
            );


            console.log(
                "⏳ AI voice countdown started"
            );


            timer =
                setInterval(() => {

                    count--;

                    setCountDown(
                        count
                    );


                    console.log(
                        "Countdown:",
                        count
                    );


                    /*
                    ====================================================
                    COUNTDOWN FINISHED
                    ====================================================
                    */

                    if (
                        count <= 0
                    ) {

                        clearInterval(
                            timer
                        );

                        timer =
                            null;


                        console.log(
                            "🎙 Countdown finished"
                        );

                        console.log(
                            "▶️ Playing AI question..."
                        );


                        player
                            .play()
                            .then(() => {

                                console.log(
                                    "✅ AI question playing"
                                );

                            })
                            .catch((error) => {

                                console.error(
                                    "❌ AI audio play failed:",
                                    error
                                );

                                console.log(
                                    "User can press Replay."
                                );

                            });

                    }

                }, 1000);


        }
        catch (error) {

            console.error(
                "❌ AI audio creation failed:",
                error
            );

            setIsSpeaking(
                false
            );

        }


        /*
        ============================================================
        CLEANUP
        ============================================================
        */

        return () => {

            console.log(
                "Cleaning previous AI audio..."
            );


            if (timer) {

                clearInterval(
                    timer
                );

            }


            if (player) {

                player.pause();

                player.currentTime =
                    0;

                player.onplay =
                    null;

                player.onended =
                    null;

                player.onerror =
                    null;

            }


            setIsSpeaking(
                false
            );

        };

    }, [
        audio,
        interviewType,
        aiQuestionIsVoice,
        question
    ]);


    /*
    ============================================================
    PLAY / REPLAY AUDIO
    ============================================================
    */

    const playAudio = () => {

        if (
            !audioRef.current
        ) {

            console.log(
                "❌ Audio is not ready"
            );

            return;

        }


        console.log(
            "▶️ Replaying AI question..."
        );


        audioRef.current.currentTime =
            0;


        audioRef.current
            .play()
            .then(() => {

                console.log(
                    "✅ Replay started"
                );

            })
            .catch((error) => {

                console.error(
                    "❌ Replay failed:",
                    error
                );

            });

    };


    /*
    ============================================================
    STOP AUDIO
    ============================================================
    */

    const stopAudio = () => {

        if (
            audioRef.current
        ) {

            audioRef.current.pause();

            audioRef.current.currentTime =
                0;

        }


        setIsSpeaking(
            false
        );

    };


    /*
    ============================================================
    SUBMIT ANSWER
    ============================================================
    */

    const handleSubmitAnswer = () => {

        console.log(
            "Submitting answer..."
        );


        sendTextAnswerAudioToApi({

            answer,

            mockInterviewId,

            question

        });

    };


    /*
    ============================================================
    STOP INTERVIEW
    ============================================================
    */

    const handleStopInterview = () => {

        stopAudio();


        if (
            isRecording
        ) {

            stopUserAudioRecording();

        }


        setShowInterviewCompleteMsg(
            true
        );

    };


    /*
    ============================================================
    SHOW RESULT
    ============================================================
    */

    const handleResult = async () => {

        try {

            await finishVoiceInterview({
                mockInterviewId
            });


            navigate(
                "/mock/text/result"
            );

        }
        catch (error) {

            console.error(
                "Error generating interview result:",
                error
            );

        }

    };


    /*
    ============================================================
    COMPONENT CLEANUP
    ============================================================
    */

    useEffect(() => {

        return () => {

            /*
            Stop audio
            */

            if (
                audioRef.current
            ) {

                audioRef.current.pause();

                audioRef.current.currentTime =
                    0;

            }


            /*
            Remove object URL
            */

            if (
                audioURLRef.current
            ) {

                URL.revokeObjectURL(
                    audioURLRef.current
                );

                audioURLRef.current =
                    null;

            }

        };

    }, []);


    /*
    ============================================================
    LOADING
    ============================================================
    */

    if (
        loading
    ) {

        return (

            <div className="loading-screen">

                <div className="loader"></div>

                <h2>
                    Generating your interview question...
                </h2>

            </div>

        );

    }


    /*
    ============================================================
    EVALUATING ANSWER
    ============================================================
    */

    if (
        showLoadingMsg
    ) {

        return (

            <div className="loading-screen">

                <div className="loader"></div>

                <h2>
                    Evaluating your answer...
                </h2>

                <p>
                    Preparing next question...
                </p>

            </div>

        );

    }


    /*
    ============================================================
    INTERVIEW COMPLETED
    ============================================================
    */

    if (
        interviewCompleted ||
        showInterviewCompleteMsg
    ) {

        return (

            <div className="complete-container">

                <style>{`

                    .complete-container {

                        min-height: 100vh;

                        width: 100%;

                        display: flex;

                        justify-content: center;

                        align-items: center;

                        padding: 30px;

                        background:
                            radial-gradient(
                                circle at top left,
                                rgba(99, 102, 241, 0.25),
                                transparent 35%
                            ),
                            radial-gradient(
                                circle at bottom right,
                                rgba(139, 92, 246, 0.2),
                                transparent 35%
                            ),
                            linear-gradient(
                                135deg,
                                #0f172a,
                                #172033,
                                #111827
                            );

                        color: white;

                    }


                    .complete-card {

                        width: 100%;

                        max-width: 700px;

                        padding: 50px 45px;

                        text-align: center;

                        background:
                            rgba(30, 41, 59, 0.9);

                        border:
                            1px solid
                            rgba(148, 163, 184, 0.2);

                        border-radius: 25px;

                        box-shadow:
                            0 25px 60px
                            rgba(0, 0, 0, 0.45),

                            0 0 40px
                            rgba(99, 102, 241, 0.12);

                        backdrop-filter:
                            blur(15px);

                        animation:
                            completeCardAppear
                            0.6s ease;

                    }


                    .complete-card h1 {

                        margin:
                            0 0 30px;

                        font-size:
                            36px;

                        font-weight:
                            800;

                        color:
                            #ffffff;

                    }


                    .complete-card p {

                        margin:
                            15px 0;

                        font-size:
                            17px;

                        line-height:
                            1.7;

                        color:
                            #cbd5e1;

                    }


                    .complete-card h3 {

                        margin-top:
                            35px;

                        margin-bottom:
                            20px;

                        font-size:
                            20px;

                        color:
                            #a5b4fc;

                    }


                    .complete-card button {

                        width:
                            220px;

                        padding:
                            15px 25px;

                        border:
                            none;

                        border-radius:
                            12px;

                        background:
                            linear-gradient(
                                135deg,
                                #6366f1,
                                #8b5cf6
                            );

                        color:
                            white;

                        font-size:
                            18px;

                        font-weight:
                            700;

                        cursor:
                            pointer;

                        transition:
                            all 0.3s ease;

                        box-shadow:
                            0 8px 20px
                            rgba(99, 102, 241, 0.3);

                    }


                    .complete-card button:hover {

                        transform:
                            translateY(-3px)
                            scale(1.02);

                        box-shadow:
                            0 12px 30px
                            rgba(99, 102, 241, 0.5);

                    }


                    .complete-card button:active {

                        transform:
                            scale(0.97);

                    }


                    @keyframes completeCardAppear {

                        from {

                            opacity:
                                0;

                            transform:
                                translateY(25px)
                                scale(0.97);

                        }

                        to {

                            opacity:
                                1;

                            transform:
                                translateY(0)
                                scale(1);

                        }

                    }


                    @media (max-width: 600px) {

                        .complete-container {

                            padding:
                                20px;

                        }


                        .complete-card {

                            padding:
                                35px 25px;

                        }


                        .complete-card h1 {

                            font-size:
                                28px;

                        }


                        .complete-card p {

                            font-size:
                                15px;

                        }


                        .complete-card h3 {

                            font-size:
                                18px;

                        }


                        .complete-card button {

                            width:
                                100%;

                        }

                    }

                `}</style>


                <div className="complete-card">

                    <h1>
                        🎉 Interview Completed!
                    </h1>


                    <p>
                        Thank you for completing your AI Mock Interview.
                    </p>


                    <p>
                        Your responses have been successfully evaluated.
                    </p>


                    <p>
                        We are preparing your detailed performance
                        report with scores, personalized feedback,
                        and improvement suggestions.
                    </p>


                    <h3>
                        If you want to see your result...
                    </h3>


                    <button
                        onClick={handleResult}
                    >
                        View Result →
                    </button>

                </div>

            </div>

        );

    }


    /*
    ============================================================
    MAIN INTERVIEW PAGE
    ============================================================
    */

    return (

        <div className="voice-interview-container">


            {/* =====================================================
                AI QUESTION
            ===================================================== */}

            <div className="ai-question-card">

                <h2>
                    🤖 AI Interviewer
                </h2>


                {aiQuestionIsVoice ? (

                    <div>

                        <p className="status">

                            {isSpeaking
                                ? "🔊 AI is speaking..."
                                : "AI Question"
                            }

                        </p>


                        {countDown > 0 &&
                         !isSpeaking && (

                            <div className="countdown">

                                AI will read question in{" "}
                                {countDown}s...

                            </div>

                        )}


                        <h3>
                            {question}
                        </h3>


                        <button
                            onClick={playAudio}
                        >
                            🔊 Replay
                        </button>


                        <button
                            onClick={stopAudio}
                        >
                            ⏹ Stop
                        </button>

                    </div>

                ) : (

                    <div>

                        <p className="status">
                            AI Question
                        </p>


                        <h3>
                            {question}
                        </h3>

                    </div>

                )}

            </div>


            {/* =====================================================
                USER ANSWER
            ===================================================== */}

            <div className="answer-card">

                <h2>
                    Your Answer
                </h2>


                {userAnswerIsVoice && (

                    !isRecording ? (

                        <button
                            style={{
                                marginBottom: "20px"
                            }}
                            onClick={
                                startToRecordUserAnswer
                            }
                        >
                            🎤 Start Speaking
                        </button>

                    ) : (

                        <button
                            onClick={
                                stopUserAudioRecording
                            }
                        >
                            ⏹ Stop Speaking
                        </button>

                    )

                )}


                <textarea

                    value={
                        answer || ""
                    }

                    onChange={(e) =>
                        setAnswer(
                            e.target.value
                        )
                    }

                    placeholder={
                        userAnswerIsVoice
                            ? (
                                isRecording
                                    ? "🎤 Listening..."
                                    : "Your spoken answer will appear here..."
                            )
                            : "Type your answer..."
                    }

                />


                {isVoiceText && (

                    <button
                        onClick={
                            handleSubmitAnswer
                        }
                    >
                        Submit Answer
                    </button>

                )}


                {userAnswerIsVoice && (

                    <button

                        disabled={
                            !transcriptionReady ||
                            isRecording
                        }

                        onClick={
                            handleSubmitAnswer
                        }

                    >
                        Submit Answer

                    </button>

                )}


                {stopAllowed && (

                    <button
                        onClick={
                            handleStopInterview
                        }
                    >
                        Stop Interview
                    </button>

                )}


                {score !== undefined &&
                 score !== null && (

                    <div className="score-card">

                        <h3>
                            Score
                        </h3>

                        <p className="score-value">
                            {score}/10
                        </p>

                    </div>

                )}


                {feedback && (

                    <div className="feedback-card">

                        <h3>
                            Feedback
                        </h3>

                        <p className="feedback-text">
                            {feedback}
                        </p>

                    </div>

                )}

            </div>

        </div>

    );

};


export default QuestionAnswerAudio;