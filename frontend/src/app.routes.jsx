import{createBrowserRouter} from "react-router"
import Login from "./auth/pages/Login"
import Register from "./auth/pages/register"
import Protected from "./auth/components/Protected"
import Home from "./interview/pages/Home"
import Interview from "./interview/pages/Interview"
import MyActivity from "./interview/pages/MyActivity"
import TextStartQuestion from "./mockInterview/pages/TextStartQuestion"
import QuestionAnswer from "./mockInterview/pages/questionAnswer"
import Result from "./mockInterview/pages/Result"
import CompleteMock from "./mockInterview/pages/CompleteMock"
import Profile from "./interview/pages/Profile"
import { VoiceContext, VoiceProvider } from "./mockInterview/voiceService/service/voice.context"
import QuestionAnswerAudio from "./mockInterview/voiceService/pages/QuestionAnswerAudio"
import AllMockInterviews from "./mockInterview/voiceService/pages/AllMockInterviews"
import Features from "./interview/pages/Features"


export const router=createBrowserRouter([
{
        path:"/login",
        element:<Login/>
},
{
        path:"/register",
        element:<Register/>
},

{
        path:"/",
        element:<Protected><Home/></Protected>
},
{
        path:"/Features",
        element:<Protected><Features/></Protected>
},{
        path:`/interview/:id`,
        element:<Protected><Interview/></Protected>
},
// {
//         path:`/profile`,
//         element:<Protected><Profile/></Protected>
// }
{
        path:`/myActivity`,
        element:<Protected><MyActivity/></Protected>
 }
 ,
 {
        path:`/mockInterview`,
        element:<Protected><TextStartQuestion/></Protected>
 }
,{
        path:`/mock/text`,
        element:<Protected><QuestionAnswer/></Protected>
},
{
        path:`/mock/text/result`,
        element:<Protected><Result/></Protected>
},
{
        path:`/mock/text/:mockId`,
        element:<Protected><CompleteMock/></Protected>
},

{
        path:`/mock/voice`,
        element:<Protected>
                
                    <QuestionAnswerAudio/>
               
                </Protected>
}
,{
        path:`/allMocks`,
        element:<Protected><AllMockInterviews/></Protected>
},{
        path:`/Profile`,
        element:<Protected><Profile/></Protected>
}
])