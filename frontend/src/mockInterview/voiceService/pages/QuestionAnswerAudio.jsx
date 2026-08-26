import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../style/QuestionAnswer.css";
import useVoice from "../hooks/useVoice";
import useMock from "../../hooks/useMock";

const QuestionAnswerAudio = () => {

const {mockInterviewId,answer,stopAllowed,
    score,
    feedback,
    interviewCompleted,showLoadingMsg,question,setAnswer,interviewType}=useMock()

const {
    sendTextAnswerVoice,
    audio,
    loading,
    finishVoiceInterview,
    startToRecordUserAnswer,stopUserAudioRecording,isRecording,transcriptionReady,
    sendTextAnswerAudioToApi
    } = useVoice();

const navigate = useNavigate();

const [showInterviewCompleteMsg,setShowInterviewCompleteMsg]
=
useState(false);

const [isSpeaking,setIsSpeaking]=useState(false);
const [countDown, setCountDown] = useState(4);
//const [isCountingDown, setIsCountingDown] = useState(false);
const audioRef = useRef(null);

const audioURLRef = useRef(null);

// base64 -> Blob conversion

const base64ToBlob = (base64,mimeType)=>{

    if(base64.includes(",")){

        base64 =
        base64.split(",")[1];

    }

    const byteCharacters =
    window.atob(base64);

    const sliceSize = 1024;

    const byteArrays = [];

    for(
        let offset=0;
        offset<byteCharacters.length;
        offset+=sliceSize
    ){

        const slice =
        byteCharacters.slice(
            offset,
            offset+sliceSize
        );

        const byteNumbers =
        new Array(slice.length);

        for(
            let i=0;
            i<slice.length;
            i++
        ){

            byteNumbers[i] =
            slice.charCodeAt(i);

        }

        const byteArray =
        new Uint8Array(byteNumbers);

        byteArrays.push(byteArray);

    }

    return new Blob(
        byteArrays,
        {
            type:mimeType
        }
    );

};

// create audio when backend sends new question

useEffect(() => {

    // We only need this logic when audio exists
    if (!audio) return;

    // Only Voice-Text gets automatic countdown
    if (interviewType !== "Voice-Text") return;

    console.log("Voice-Text audio received");

    let player = null;
    let timer = null;

    try {

        console.log(
            "Frontend Base64 length:",
            audio.length
        );

        const audioBlob = base64ToBlob(
            audio,
            "audio/wav"
        );

        console.log(
            "Blob size:",
            audioBlob.size
        );

        // Remove previous audio URL
        if (audioURLRef.current) {
            URL.revokeObjectURL(
                audioURLRef.current
            );
        }

        // Stop previous audio
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }

        const audioURL =
            URL.createObjectURL(audioBlob);

        audioURLRef.current = audioURL;

        player = new Audio(audioURL);

        player.preload = "auto";

        player.onplay = () => {

            console.log("AI audio started");

            setIsSpeaking(true);

        };

        player.onended = () => {

            console.log("AI audio ended");

            setIsSpeaking(false);

        };

        player.onerror = (e) => {

            console.error(
                "Audio error:",
                e
            );

            setIsSpeaking(false);

        };

        audioRef.current = player;


        // ==========================================
        // START COUNTDOWN
        // ==========================================

        let count = 4;

        setCountDown(4);

        console.log(
            "Countdown started:",
            count
        );


        timer = setInterval(() => {

            count--;

            console.log(
                "Countdown:",
                count
            );

            setCountDown(count);


            if (count === 0) {

                clearInterval(timer);

                console.log(
                    "Countdown finished. Playing AI question..."
                );

                player
                    .play()
                    .catch(error => {

                        console.error(
                            "Audio play failed:",
                            error
                        );

                    });

            }

        }, 1000);


    } catch (error) {

        console.error(
            "Audio creation failed:",
            error
        );

    }


    // ==========================================
    // CLEANUP
    // ==========================================

    return () => {

        console.log(
            "Cleaning audio/countdown"
        );

        if (timer) {
            clearInterval(timer);
        }

        if (player) {
            player.pause();
            player.currentTime = 0;
        }

    };

}, [audio, interviewType]);


const playAudio=()=>{

    if(!audioRef.current){

        console.log(
            "Audio not ready"
        );

        return;

    }

    audioRef.current.play()

    .catch(error=>{

        console.log(
            "Play error:",
            error
        );

    });

};

const stopAudio=()=>{
    if(audioRef.current){
    audioRef.current.pause();
    audioRef.current.currentTime=0;
}
 setIsSpeaking(false);
};

const handleSubmitAnswer=()=>{

sendTextAnswerAudioToApi({

    answer,
    mockInterviewId,
    question

    });
};

const handleStopInterview=()=>{

    setShowInterviewCompleteMsg(true);

};
const handleResult=async()=>{
    await finishVoiceInterview({
       mockInterviewId
    })
      navigate(
        "/mock/text/result"
    );
};

if(loading){

return (

<div className="loading-screen">

<div className="loader"></div>

<h2>
Generating your interview question...
</h2>

</div>
);
}

if(showLoadingMsg){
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

if (interviewCompleted ||showInterviewCompleteMsg) {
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

            background: rgba(30, 41, 59, 0.9);

            border: 1px solid rgba(148, 163, 184, 0.2);

            border-radius: 25px;

            box-shadow:
                0 25px 60px rgba(0, 0, 0, 0.45),
                0 0 40px rgba(99, 102, 241, 0.12);

            backdrop-filter: blur(15px);

            animation: completeCardAppear 0.6s ease;
        }


        .complete-card h1 {
            margin: 0 0 30px;

            font-size: 36px;

            font-weight: 800;

            color: #ffffff;
        }


        .complete-card p {
            margin: 15px 0;

            font-size: 17px;

            line-height: 1.7;

            color: #cbd5e1;
        }


        .complete-card h3 {
            margin-top: 35px;

            margin-bottom: 20px;

            font-size: 20px;

            color: #a5b4fc;
        }


        .complete-card button {
            width: 220px;

            padding: 15px 25px;

            border: none;

            border-radius: 12px;

            background: linear-gradient(
                135deg,
                #6366f1,
                #8b5cf6
            );

            color: white;

            font-size: 18px;

            font-weight: 700;

            cursor: pointer;

            transition: all 0.3s ease;

            box-shadow:
                0 8px 20px rgba(99, 102, 241, 0.3);
        }


        .complete-card button:hover {
            transform: translateY(-3px) scale(1.02);

            box-shadow:
                0 12px 30px rgba(99, 102, 241, 0.5);
        }


        .complete-card button:active {
            transform: scale(0.97);
        }


        @keyframes completeCardAppear {

            from {
                opacity: 0;
                transform: translateY(25px) scale(0.97);
            }

            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }

        }


        @media (max-width: 600px) {

            .complete-container {
                padding: 20px;
            }

            .complete-card {
                padding: 35px 25px;
            }

            .complete-card h1 {
                font-size: 28px;
            }

            .complete-card p {
                font-size: 15px;
            }

            .complete-card h3 {
                font-size: 18px;
            }

            .complete-card button {
                width: 100%;
            }

        }
    `}</style>


    <div className="complete-card">

        <h1>🎉 Interview Completed!</h1>

        <p>
            Thank you for completing your AI Mock Interview.
        </p>

        <p>
            Your responses have been successfully evaluated.
        </p>

        <p>
            We are preparing your detailed performance report with
            scores, personalized feedback, and improvement suggestions.
        </p>

        <h3>
            If you want to see your result...
        </h3>

        <button onClick={handleResult}>
            View Result →
        </button>

    </div>

</div>
    );
    
}

return (

<div className="voice-interview-container">

<div className="ai-question-card">

    <h2>
        🤖 AI Interviewer
    </h2>

    {interviewType === "Voice-Text" ||
     interviewType === "Voice-Voice" ? (

        <div>

            <p className="status">
                {isSpeaking
                    ? "🔊 AI is speaking..."
                    : "AI Question"
                }
            </p>

            {(interviewType === "Voice-Text" || interviewType === "Voice-Voice")
            && countDown > 0 &&
                !isSpeaking && (
                    <div className="countdown">
                        AI will read question in {countDown}s....
                    </div>
                )
            }

            <h3>
                {question}
            </h3>

            <button onClick={playAudio}>
                🔊 Replay
            </button>

            <button onClick={stopAudio}>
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

<div className="answer-card">

<h2>
Your Answer
</h2>

{(interviewType === "Text-Voice" || interviewType === "Voice-Voice") && (
    !isRecording ? (
        <button
            style={{ marginBottom: "20px" }}
            onClick={startToRecordUserAnswer}
        >
            🎤 Start Speaking
        </button>
    ) : (
        <button onClick={stopUserAudioRecording}>
            ⏹ Stop Speaking
        </button>
    )
)}

<textarea

value={answer}

onChange={(e)=>
setAnswer(e.target.value)
}
placeholder="Type your answer..."
/>

{interviewType=="Voice-Text" &&<button onClick={handleSubmitAnswer}>

Submit Answer

</button>
}

{(interviewType=="Text-Voice" ||interviewType=="Voice-Voice") &&
<button
    disabled={
        !transcriptionReady ||
        isRecording
    }
    onClick={handleSubmitAnswer}
>
    Submit Answer
</button>
}

{stopAllowed &&

<button onClick={handleStopInterview}>

Stop Interview

</button>

}

{score && (
  <div className="score-card">
    <h3>Score</h3>
    <p className="score-value">
      {score}/10
    </p>
  </div>
)}

{feedback && (
  <div className="feedback-card">
    <h3>Feedback</h3>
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
















// import React, { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "../style/QuestionAnswer.css";
// import useVoice from "../hooks/useVoice";
// import useMock from "../../hooks/useMock";
// const QuestionAnswerAudio = () => {
//   /* ============================================================ useMock ============================================================ */ const {
//     mockInterviewId,
//     answer,
//     stopAllowed,
//     score,
//     feedback,
//     interviewCompleted,
//     showLoadingMsg,
//     question,
//     setAnswer,
//     interviewType,
//   } = useMock();
//   /* ============================================================ useVoice ============================================================ */ const {
//     sendTextAnswerVoice,
//     audio,
//     loading,
//     finishVoiceInterview,
//     startToRecordUserAnswer,
//     stopUserAudioRecording,
//     isRecording,
//   } = useVoice();
//   /* ============================================================ NAVIGATION ============================================================ */ const navigate =
//     useNavigate();
//   /* ============================================================ LOCAL STATE ============================================================ */ const [
//     showInterviewCompleteMsg,
//     setShowInterviewCompleteMsg,
//   ] = useState(false);
//   const [isSpeaking, setIsSpeaking] = useState(false);
//   /* ============================================================ AUDIO REFS ============================================================ */ const audioRef =
//     useRef(null);
//   const audioURLRef = useRef(null);
//   /* ============================================================ INTERVIEW MODES ============================================================ Text-Text AI Question -> Text User Answer -> Text Text-Voice AI Question -> Text User Answer -> Voice Voice-Text AI Question -> Voice User Answer -> Text Voice-Voice AI Question -> Voice User Answer -> Voice ============================================================ */ const isTextText =
//     interviewType === "Text-Text";
//   const isTextVoice = interviewType === "Text-Voice";
//   const isVoiceText = interviewType === "Voice-Text";
//   const isVoiceVoice = interviewType === "Voice-Voice";
//   /* AI question should be audio only for: Voice-Text Voice-Voice */ const aiQuestionIsVoice =
//     isVoiceText || isVoiceVoice;
//   /* User answer should be audio only for: Text-Voice Voice-Voice */ const userAnswerIsVoice =
//     isTextVoice || isVoiceVoice;
//   /* ============================================================ DEBUG ============================================================ */ useEffect(() => {
//     console.log("QUESTION ANSWER PAGE STATE:", {
//       interviewType,
//       mockInterviewId,
//       question,
//       answer,
//       isTextText,
//       isTextVoice,
//       isVoiceText,
//       isVoiceVoice,
//       aiQuestionIsVoice,
//       userAnswerIsVoice,
//       isRecording,
//       loading,
//       showLoadingMsg,
//       stopAllowed,
//       interviewCompleted,
//     });
//   }, [
//     interviewType,
//     mockInterviewId,
//     question,
//     answer,
//     isTextText,
//     isTextVoice,
//     isVoiceText,
//     isVoiceVoice,
//     aiQuestionIsVoice,
//     userAnswerIsVoice,
//     isRecording,
//     loading,
//     showLoadingMsg,
//     stopAllowed,
//     interviewCompleted,
//   ]);
//   /* ============================================================ BASE64 -> BLOB ============================================================ */ const base64ToBlob =
//     (base64, mimeType) => {
//       try {
//         /* If backend sends: data:audio/wav;base64,UklGR... remove everything before comma. */ if (
//           base64.includes(",")
//         ) {
//           base64 = base64.split(",")[1];
//         }
//         const byteCharacters = window.atob(base64);
//         /* Chunking is important here. This is the same approach that fixed the previous noisy/dull audio issue. */ const sliceSize = 1024;
//         const byteArrays = [];
//         for (
//           let offset = 0;
//           offset < byteCharacters.length;
//           offset += sliceSize
//         ) {
//           const slice = byteCharacters.slice(offset, offset + sliceSize);
//           const byteNumbers = new Array(slice.length);
//           for (let i = 0; i < slice.length; i++) {
//             byteNumbers[i] = slice.charCodeAt(i);
//           }
//           const byteArray = new Uint8Array(byteNumbers);
//           byteArrays.push(byteArray);
//         }
//         return new Blob(byteArrays, { type: mimeType });
//       } catch (error) {
//         console.error("Base64 to Blob conversion failed:", error);
//         return null;
//       }
//     };
//   /* ============================================================ CREATE AI AUDIO ============================================================ IMPORTANT: Audio should ONLY be created for: Voice-Text Voice-Voice It should NOT be created for: Text-Text Text-Voice ============================================================ */ 
//   useEffect(() => {
//     /* No backend audio */ if (!audio) {
//       return;
//     }
//     /* Text-Text and Text-Voice don't need AI voice. */ if (
//       !aiQuestionIsVoice
//     ) {
//       console.log("AI audio ignored because current mode is:", interviewType);
//       return;
//     }
//     try {
//       console.log("Frontend Base64 length:", audio.length);
//       const audioBlob = base64ToBlob(audio, "audio/wav");
//       if (!audioBlob) {
//         console.error("Audio blob could not be created");
//         return;
//       }
//       console.log("Blob size:", audioBlob.size);
//       /* Remove old URL */ if (audioURLRef.current) {
//         URL.revokeObjectURL(audioURLRef.current);
//       }
//       /* Stop previous audio */ if (audioRef.current) {
//         audioRef.current.pause();
//         audioRef.current.currentTime = 0;
//       }
//       /* Create new audio URL */ const audioURL =
//         URL.createObjectURL(audioBlob);
//       audioURLRef.current = audioURL;
//       /* Create audio player */ const player = new Audio(audioURL);
//       player.preload = "auto";
//       /* Audio starts */ player.onplay = () => {
//         console.log("AI audio started");
//         setIsSpeaking(true);
//       };
//       /* Audio ends */ player.onended = () => {
//         console.log("AI audio ended");
//         setIsSpeaking(false);
//       };
//       /* Audio error */ player.onerror = (e) => {
//         console.error("Audio error:", e);
//         setIsSpeaking(false);
//       };
//       audioRef.current = player;
//       /* Automatically play the AI question. Browser may block autoplay in some cases. In that case user can press Replay. */ player
//         .play()
//         .then(() => {
//           console.log("AI question playing automatically");
//         })
//         .catch((error) => {
//           console.log("Autoplay blocked. User can press Replay.", error);
//         });
//     } catch (error) {
//       console.error("Audio creation failed:", error);
//     }
//   }, [audio, aiQuestionIsVoice, interviewType]);
//   /* ============================================================ PLAY AUDIO ============================================================ */ 
//   const playAudio =
//     () => {
//       if (!audioRef.current) {
//         console.log("Audio not ready");
//         return;
//       }
//       /* Start from beginning */ audioRef.current.currentTime = 0;
//       audioRef.current
//         .play()
//         .then(() => {
//           console.log("AI audio replay started");
//         })
//         .catch((error) => {
//           console.error("Play error:", error);
//         });
//     };
//   /* ============================================================ STOP AUDIO ============================================================ */ 
//   const stopAudio =
//     () => {
//       if (audioRef.current) {
//         audioRef.current.pause();
//         audioRef.current.currentTime = 0;
//       }
//       setIsSpeaking(false);
//     };
//   /* ============================================================ SUBMIT ANSWER ============================================================ */ 
//   const handleSubmitAnswer =
//     () => {
//     //   /* Don't submit empty answer. */ if (!answer || !answer.trim()) {
//     //     alert("Please provide your answer.");
//     //     return;
//     //   }
//       /* Stop AI audio if it is playing. */ //stopAudio();
//       /* If voice recording is still active, stop it before submitting. */ if(isRecording) {
//         stopUserAudioRecording();
//       }
//       /* Your existing voice API. The important point is: For Text-Text: answer is typed text. For Text-Voice: answer comes from speech-to-text. For Voice-Text: answer is typed text. For Voice-Voice: answer comes from speech-to-text. Therefore the same evaluation function can be used. */ sendTextAnswerVoice(
//         { answer, mockInterviewId, question },
//       );
//     };
//   /* ============================================================ STOP INTERVIEW ============================================================ */ 
//   const handleStopInterview =
//     () => {
//       /* Stop AI audio. */ stopAudio();
//       /* Stop microphone. */ if (isRecording) {
//         stopUserAudioRecording();
//       }
//       /* Show completion screen. */ setShowInterviewCompleteMsg(true);
//     };
//   /* ============================================================ RESULT PAGE ============================================================ */ const handleResult =
//     async () => {
//       try {
//         await finishVoiceInterview({ mockInterviewId });
//         navigate("/mock/text/result");
//       } catch (error) {
//         console.error("Error generating interview result:", error);
//       }
//     };
//   /* ============================================================ CLEANUP AUDIO ============================================================ */ useEffect(() => {
//     return () => {
//       /* Stop audio */ if (audioRef.current) {
//         audioRef.current.pause();
//         audioRef.current.currentTime = 0;
//       }
//       /* Remove object URL */ if (audioURLRef.current) {
//         URL.revokeObjectURL(audioURLRef.current);
//       }
//     };
//   }, []);
//   /* ============================================================ LOADING ============================================================ */ if (
//     loading
//   ) {
//     return (
//       <div className="loading-screen">
//         {" "}
//         <div className="loader"></div>{" "}
//         <h2> Generating your interview question... </h2>{" "}
//       </div>
//     );
//   }
//   /* ============================================================ EVALUATING ANSWER ============================================================ */ if (
//     showLoadingMsg
//   ) {
//     return (
//       <div className="loading-screen">
//         {" "}
//         <div className="loader"></div> <h2> Evaluating your answer... </h2>{" "}
//         <p> Preparing next question... </p>{" "}
//       </div>
//     );
//   }
//   /* ============================================================ INTERVIEW COMPLETED ============================================================ */ if (
//     interviewCompleted ||
//     showInterviewCompleteMsg
//   ) {
//     return (
//       <div className="complete-container">
//         {" "}
//         <div className="complete-card">
//           {" "}
//           <h1> 🎉 Interview Completed! </h1>{" "}
//           <p> Thank you for completing your AI Mock Interview. </p>{" "}
//           <p> Your responses have been successfully evaluated. </p>{" "}
//           <p>
//             {" "}
//             We are preparing your detailed performance report with scores,
//             personalized feedback, and improvement suggestions.{" "}
//           </p>{" "}
//           <h3> If you want to see Your Result..... </h3>{" "}
//           <button onClick={handleResult}> Result </button>{" "}
//         </div>{" "}
//       </div>
//     );
//   }
//   /* ============================================================ MAIN PAGE ============================================================ */ 
//   return (
//     <div className="voice-interview-container">
//       {" "}
//       {/* ===================================================== AI QUESTION CARD ===================================================== */}{" "}
//       <div className="ai-question-card">
//         {" "}
//         <h2> 🤖 AI Interviewer </h2>{" "}
//         {/* ================================================= VOICE QUESTION Voice-Text Voice-Voice ================================================= */}{" "}
//         {aiQuestionIsVoice ? (
//           <div>
//             {" "}
//             <p className="status">
//               {" "}
//               {isSpeaking ? "🔊 AI is speaking..." : "AI Question"}{" "}
//             </p>{" "}
//             <h3> {question} </h3>{" "}
//             <button onClick={playAudio}> 🔊 Replay </button>{" "}
//             <button onClick={stopAudio}> ⏹ Stop </button>{" "}
//           </div>
//         ) : (
//           /* ============================================= TEXT QUESTION Text-Text Text-Voice ============================================= */ <div>
//             {" "}
//             <p className="status"> AI Question </p> <h3> {question} </h3>{" "}
//           </div>
//         )}{" "}
//       </div>{" "}
//       {/* ===================================================== ANSWER CARD ===================================================== */}{" "}
//       <div className="answer-card">
//         {" "}
//         <h2> Your Answer </h2>{" "}
//         {/* ================================================= TEXT ANSWER Text-Text Voice-Text ================================================= */}{" "}
//         {!userAnswerIsVoice && (
//           <div>
//             {" "}
//             <textarea
//               value={answer || ""}
//               onChange={(e) => setAnswer(e.target.value)}
//               placeholder="Type your answer..."
//             />{" "}
//           </div>
//         )}{" "}
//         {/* ================================================= VOICE ANSWER Text-Voice Voice-Voice ================================================= */}{" "}
//         {userAnswerIsVoice && (
//           <div>
//             {" "}
//             {!isRecording ? (
//               <button onClick={startToRecordUserAnswer}>
//                 {" "}
//                 🎤 Start Speaking{" "}
//               </button>
//             ) : (
//               <button onClick={stopUserAudioRecording}>
//                 {" "}
//                 ⏹ Stop Speaking{" "}
//               </button>
//             )}{" "}
//             {/* Speech-to-text result. User can edit the transcription before submitting. */}{" "}
//             <textarea
//               value={answer || ""}
//               onChange={(e) => setAnswer(e.target.value)}
//               placeholder={
//                 isRecording
//                   ? "🎤 Listening..."
//                   : "Your spoken answer will appear here..."
//               }
//             />{" "}
//           </div>
//         )}{" "}
//         {/* ================================================= SUBMIT BUTTON ================================================= */}{" "}
//         <button
//           onClick={handleSubmitAnswer}
//           disabled={!answer || !answer.trim()}
//         >
//           {" "}
//           Submit Answer{" "}
//         </button>{" "}
//         {/* ================================================= STOP INTERVIEW ================================================= */}{" "}
//         {stopAllowed && (
//           <button onClick={handleStopInterview}> Stop Interview </button>
//         )}{" "}
//         {/* ================================================= SCORE ================================================= */}{" "}
//         {score !== undefined && score !== null && (
//           <div className="score-card">
//             {" "}
//             <h3> Score </h3> <p className="score-value"> {score}/10 </p>{" "}
//           </div>
//         )}{" "}
//         {/* ================================================= FEEDBACK ================================================= */}{" "}
//         {feedback && (
//           <div className="feedback-card">
//             {" "}
//             <h3> Feedback </h3>{" "}
//             <p className="feedback-text"> {feedback} </p>{" "}
//           </div>
//         )}{" "}
//       </div>{" "}
//     </div>
//   );
// };

// export default QuestionAnswerAudio
