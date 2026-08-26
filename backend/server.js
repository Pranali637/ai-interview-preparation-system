require("dotenv").config();

const http = require("http");
const WebSocket = require("ws");

const app = require("./src/app");

const {
    transcribeAudio
} = require("./src/services/speechToText.services");


/*
============================================================
CREATE HTTP SERVER
============================================================
*/

const server = http.createServer(app);


/*
============================================================
CREATE WEBSOCKET SERVER
============================================================
*/

const wss = new WebSocket.Server({
    server,
    path: "/ws"
});


/*
============================================================
WEBSOCKET CONNECTION
============================================================
*/

wss.on("connection", (socket) => {

    console.log(
        "WebSocket client connected"
    );


    /*
    ========================================================
    STATE FOR THIS CLIENT
    ========================================================
    */

    let audioChunks = [];

    let isRecording = false;

    let isProcessing = false;


    /*
    ========================================================
    MESSAGE
    ========================================================
    */

    socket.on(
        "message",
        async (message, isBinary) => {

            /*
            =================================================
            BINARY AUDIO
            =================================================
            */

            if (isBinary) {

                console.log(
                    "Audio chunk received:",
                    message.length,
                    "bytes"
                );


                /*
                Only accept audio while recording
                */

                if (!isRecording) {

                    console.log(
                        "Ignoring audio chunk because recording is not active"
                    );

                    return;

                }


                audioChunks.push(
                    Buffer.from(message)
                );


                console.log(
                    "Total chunks:",
                    audioChunks.length
                );


                return;
            }


            /*
            =================================================
            TEXT MESSAGE
            =================================================
            */

            const text =
                message.toString();


            console.log(
                "Text message:",
                text
            );


            /*
            =================================================
            PARSE JSON
            =================================================
            */

            let data;


            try {

                data =
                    JSON.parse(text);

            }
            catch (error) {

                console.log(
                    "Invalid JSON message:",
                    text
                );

                return;

            }


            /*
            =================================================
            START RECORDING
            =================================================
            */

            if (
                data.type ===
                "START_RECORDING"
            ) {

                console.log(
                    "START_RECORDING received"
                );


                /*
                Don't start another recording while
                previous audio is being processed.
                */

                if (isProcessing) {

                    console.log(
                        "Previous recording is still being processed"
                    );


                    socket.send(
                        JSON.stringify({

                            type:
                                "TRANSCRIPTION_ERROR",

                            message:
                                "Previous recording is still being processed. Please wait."

                        })
                    );


                    return;

                }


                /*
                Clear old chunks
                */

                audioChunks = [];


                /*
                Mark recording active
                */

                isRecording = true;


                console.log(
                    "Audio chunks cleared"
                );


                console.log(
                    "Recording state:",
                    isRecording
                );


                /*
                Tell frontend
                */

                socket.send(
                    JSON.stringify({

                        type:
                            "RECORDING_STARTED"

                    })
                );


                return;

            }


            /*
            =================================================
            STOP RECORDING
            =================================================
            */

            if (
                data.type ===
                "STOP_RECORDING"
            ) {

                console.log(
                    "STOP_RECORDING received"
                );


                /*
                Mark recording stopped
                */

                isRecording = false;


                console.log(
                    "Recording state:",
                    isRecording
                );


                /*
                No audio
                */

                if (
                    audioChunks.length === 0
                ) {

                    console.log(
                        "No audio chunks received"
                    );


                    socket.send(
                        JSON.stringify({

                            type:
                                "TRANSCRIPTION_ERROR",

                            message:
                                "No audio was recorded."

                        })
                    );


                    return;

                }


                /*
                Prevent another recording
                while processing.
                */

                isProcessing = true;


                try {

                    /*
                    =========================================
                    COMBINE AUDIO CHUNKS
                    =========================================
                    */

                    const audioBuffer =
                        Buffer.concat(
                            audioChunks
                        );


                    console.log(
                        "Combined audio size:",
                        audioBuffer.length
                    );


                    /*
                    =========================================
                    SPEECH TO TEXT
                    =========================================
                    */

                    console.log(
                        "Starting speech-to-text..."
                    );


                    const transcript =
                        await transcribeAudio(
                            audioBuffer,
                            "audio/webm"
                        );


                    console.log(
                        "Final transcript:",
                        transcript
                    );


                    /*
                    =========================================
                    SEND TRANSCRIPT TO FRONTEND
                    =========================================
                    */

                    if (
                        socket.readyState ===
                        WebSocket.OPEN
                    ) {

                        socket.send(
                            JSON.stringify({

                                type:
                                    "TRANSCRIPTION_COMPLETE",

                                transcript:
                                    transcript

                            })
                        );


                        console.log(
                            "Transcript sent to frontend"
                        );

                    }


                    /*
                    =========================================
                    CLEAR AUDIO
                    =========================================
                    */

                    audioChunks = [];


                }
                catch (error) {

                    console.error(
                        "Transcription failed:",
                        error
                    );


                    if (
                        socket.readyState ===
                        WebSocket.OPEN
                    ) {

                        socket.send(
                            JSON.stringify({

                                type:
                                    "TRANSCRIPTION_ERROR",

                                message:
                                    error.message

                            })
                        );

                    }

                }
                finally {

                    /*
                    Processing finished
                    */

                    isProcessing = false;


                    console.log(
                        "Speech processing finished"
                    );

                }


                return;

            }

        }
    );


    /*
    ========================================================
    CLOSE
    ========================================================
    */

    socket.on(
        "close",
        () => {

            console.log(
                "WebSocket client disconnected"
            );


            /*
            Clean state
            */

            audioChunks = [];

            isRecording = false;

        }
    );


    /*
    ========================================================
    ERROR
    ========================================================
    */

    socket.on(
        "error",
        (error) => {

            console.error(
                "WebSocket error:",
                error
            );

        }
    );

});


/*
============================================================
START SERVER
============================================================
*/
const OpenAI = require("openai");

const ai = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1",
});
 let port=process.env.PORT || 8000;

server.listen(
    port,
    () => {

        console.log(
            "HTTP + websocket server started on port 8000"
        );

    }
);