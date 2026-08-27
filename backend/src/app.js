const express=require("express")
const { connectiondb } = require("../database")
const cookieparser=require("cookie-parser")
const intreviewRouter=require("../routes/intreview.routes.js")
const mockRouter=require("../routes/mockInterview.routes.js")
const voiceRouter=require("../routes/voiceMock.routes.js")
const userVoiceRouter=require("../routes/userAudio.routes.js")
//require all the routes here
const authRouter=require("../routes/user")
const cors=require("cors")
const app=express()

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://ai-interview-preparation-system-1-ns58.onrender.com"
    ],
    credentials: true
}));

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieparser())
app.get("/",(req,res)=>{
    res.status(200).json("backend is running...")
})
connectiondb()
.then(()=>console.log("mongodb connected"))
.catch((err)=>console.log("MONGO ERROR:",err)
)
//use all the routes here
app.use("/api/auth",authRouter)
app.use("/api/interview",intreviewRouter)
app.use("/api/mock/",mockRouter)
app.use("/api/mock/voice",voiceRouter)
app.use("/api/mock/userVoice",userVoiceRouter)

module.exports=app