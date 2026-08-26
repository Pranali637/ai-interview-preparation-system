import { createContext,Children,useState } from "react";

export const VoiceContext=createContext()

export const VoiceProvider=({children})=>{

    const [audio, setAudio] = useState("")
    const [isPlaying, setIsPlaying] = useState(false)
    const [isRecording, setIsRecording] = useState(false)
    const [microphoneStatus, setMicrophoneStatus] = useState(false)
   const [loading, setLoading] = useState(false)
   const [question, setQuestion] = useState("")
   const [transcriptionReady, setTranscriptionReady] = useState(false);
   const [allMockReports, setAllMockReports] = useState([]);
    return(
        <VoiceContext.Provider value={{audio, setAudio,isPlaying, setIsPlaying,isRecording, setIsRecording,microphoneStatus, setMicrophoneStatus,loading, setLoading,question, setQuestion,transcriptionReady, setTranscriptionReady,allMockReports, setAllMockReports}}>{children}</VoiceContext.Provider>
    )
}