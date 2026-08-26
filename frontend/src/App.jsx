import{RouterProvider} from "react-router"
import {router} from "../src/app.routes.jsx"
import { AuthProvider } from "./auth/auth.context.jsx"
import React from "react"
import { InterviewProvider } from "./features/interview/Interview.context.jsx"
import { MockProvider } from "./mockInterview/service/mock.context.jsx"
import { VoiceProvider } from "./mockInterview/voiceService/service/voice.context.jsx"
function App() {

  return (
    <AuthProvider>
      <InterviewProvider>
        <MockProvider>
           <VoiceProvider>
             <RouterProvider router={router}/>
              </VoiceProvider>
        </MockProvider>
     </InterviewProvider>
</AuthProvider>
   
)
}

export default App
