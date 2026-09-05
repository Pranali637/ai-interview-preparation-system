const { GoogleGenAI } = require("@google/genai");
const fs = require("fs");


const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_GENAI_API_KEY
});



/*
============================================================
CREATE WAV HEADER
============================================================
*/

function createWavHeader(
    dataLength,
    sampleRate = 24000
) {

    const header =
        Buffer.alloc(44);

    const byteRate =
        sampleRate * 2;


    header.write(
        "RIFF",
        0
    );


    header.writeUInt32LE(
        36 + dataLength,
        4
    );


    header.write(
        "WAVE",
        8
    );


    header.write(
        "fmt ",
        12
    );


    header.writeUInt32LE(
        16,
        16
    );


    /*
    PCM
    */

    header.writeUInt16LE(
        1,
        20
    );


    /*
    Mono
    */

    header.writeUInt16LE(
        1,
        22
    );


    /*
    Sample rate
    */

    header.writeUInt32LE(
        sampleRate,
        24
    );


    /*
    Byte rate
    */

    header.writeUInt32LE(
        byteRate,
        28
    );


    /*
    Block align
    */

    header.writeUInt16LE(
        2,
        32
    );


    /*
    Bits per sample
    */

    header.writeUInt16LE(
        16,
        34
    );


    header.write(
        "data",
        36
    );


    header.writeUInt32LE(
        dataLength,
        40
    );


    return header;
}



/*
============================================================
GENERATE SPEECH
============================================================

Text → Audio

Used for:

Voice-Text
Voice-Voice

============================================================
*/

async function generateSpeech(question) {

    try {

        const speechText = `
You are a professional AI interviewer.

Speak with:
- clear pronunciation
- natural human voice
- medium speed
- confident interviewer tone
- no robotic sound

Read this interview question:

${question}
`;


        const response =
            await ai.models.generateContent({

                model:
                    "gemini-2.5-flash-preview-tts",

                contents: [
                    {
                        parts: [
                            {
                                text:
                                    speechText
                            }
                        ]
                    }
                ],

                config: {

                    responseModalities: [
                        "AUDIO"
                    ],

                    speechConfig: {

                        voiceConfig: {

                            prebuiltVoiceConfig: {

                                voiceName:
                                    "Charon"

                            }

                        }

                    }

                }

            });


        const audioPart =
            response
                .candidates[0]
                .content
                .parts
                .find(
                    part =>
                        part.inlineData
                )
                .inlineData;


        console.log(
            "Mime:",
            audioPart.mimeType
        );


        const pcm =
            Buffer.from(
                audioPart.data,
                "base64"
            );


        console.log(
            "PCM size:",
            pcm.length
        );


        /*
        Gemini gives L16 PCM.

        Create WAV with the correct
        little-endian WAV header.
        */

        const little =
            Buffer.from(pcm);


        const wav =
            Buffer.concat([
                createWavHeader(
                    little.length,
                    24000
                ),
                little
            ]);


        const base64 =
            wav.toString(
                "base64"
            );


        fs.writeFileSync(
            "raw_test.wav",
            wav
        );


        console.log(
            "WAV size:",
            wav.length
        );


        console.log(
            "Base64 length:",
            base64.length
        );


        return {

            audio: base64,

            mimeType:
                "audio/wav"

        };


    } catch (error) {

    console.error("=================================");
    console.error("❌ SPEECH GENERATION FAILED");
    console.error("=================================");

    console.error("Message:", error.message);
    console.error("Name:", error.name);
    console.error("Status:", error.status);
    console.error("Code:", error.code);
    console.error("Full error:", error);

    throw error;
}

}



/*
============================================================
TRANSCRIBE AUDIO
============================================================

Audio → Text

Used for:

Text-Voice
Voice-Voice

============================================================
*/

async function transcribeAudio(
    audioBuffer,
    mimeType = "audio/webm"
) {

    try {

        console.log(
            "Starting speech-to-text..."
        );


        console.log(
            "Audio buffer size:",
            audioBuffer.length
        );


        console.log(
            "Audio mime type:",
            mimeType
        );


        /*
        Convert audio Buffer → base64
        */

        const audioBase64 =
            audioBuffer.toString(
                "base64"
            );


        /*
        Ask Gemini to transcribe
        the user's speech.

        IMPORTANT:
        Tell Gemini to return ONLY
        the spoken words.
        */

        const response =
            await ai.models.generateContent({

                model:
                    "gemini-3.6-flash",

                contents: [

                    {
                        parts: [

                            {
                                text: `
Transcribe the following audio.

Return ONLY the exact spoken words.

Do not:
- explain anything
- add comments
- add quotation marks
- summarize
- answer the question
- add "the user said"

Only return the speech transcript.
`
                            },

                            {
                                inlineData: {

                                    mimeType:
                                        mimeType,

                                    data:
                                        audioBase64

                                }

                            }

                        ]

                    }

                ]

            });


        /*
        Get text from Gemini
        */

        const transcript =
            response.text;


        console.log(
            "Transcript received:",
            transcript
        );


        if (
            !transcript ||
            !transcript.trim()
        ) {

            throw new Error(
                "No speech transcript was returned"
            );

        }


        return transcript.trim();


    } catch (error) {

        console.error(
            "Speech-to-text error:",
            error
        );


        throw error;

    }

}

module.exports = {

    generateSpeech,

    transcribeAudio

};












// const { GoogleGenAI } = require("@google/genai");
// const fs = require("fs");


// const ai = new GoogleGenAI({
//     apiKey: process.env.GEMINI_GENAI_API_KEY
// });


// // Create WAV header
// function createWavHeader(dataLength, sampleRate = 24000) {

//     const header = Buffer.alloc(44);

//     const byteRate = sampleRate * 2;


//     header.write("RIFF", 0);

//     header.writeUInt32LE(
//         36 + dataLength,
//         4
//     );


//     header.write("WAVE", 8);


//     header.write("fmt ", 12);

//     header.writeUInt32LE(
//         16,
//         16
//     );


//     // PCM format

//     header.writeUInt16LE(
//         1,
//         20
//     );


//     // Mono

//     header.writeUInt16LE(
//         1,
//         22
//     );


//     // Sample rate

//     header.writeUInt32LE(
//         sampleRate,
//         24
//     );


//     // Byte rate

//     header.writeUInt32LE(
//         byteRate,
//         28
//     );


//     // Block align

//     header.writeUInt16LE(
//         2,
//         32
//     );


//     // Bits per sample

//     header.writeUInt16LE(
//         16,
//         34
//     );


//     header.write("data",36);


//     header.writeUInt32LE(
//         dataLength,
//         40
//     );


//     return header;

// }





// async function generateSpeech(question){


//     try{


//         const speechText = `
// You are a professional AI interviewer.

// Speak with:
// - clear pronunciation
// - natural human voice
// - medium speed
// - confident interviewer tone
// - no robotic sound

// Read this interview question:

// ${question}
// `;



//         const response =
//         await ai.models.generateContent({

//             model:
//             "gemini-2.5-flash-preview-tts",


//             contents:[
//                 {
//                     parts:[
//                         {
//                             text:speechText
//                         }
//                     ]
//                 }
//             ],


//             config:{

//                 responseModalities:[
//                     "AUDIO"
//                 ],


//                 speechConfig:{

//                     voiceConfig:{

//                         prebuiltVoiceConfig:{

//                             voiceName:"Charon"

//                         }

//                     }

//                 }

//             }

//         });





//         const audioPart =
//         response
//         .candidates[0]
//         .content
//         .parts
//         .find(
//             part => part.inlineData
//         )
//         .inlineData;


// console.log("Mime:", audioPart.mimeType);

//          const pcm =
//         Buffer.from(
//             audioPart.data,
//             "base64"
//         );



//         console.log(
//             "PCM size:",
//             pcm.length
//         );





//         // Gemini L16 Big Endian
//         // Convert to WAV Little Endian

//         const little = Buffer.from(pcm);

//         const wav = Buffer.concat([
//     createWavHeader(
//         little.length,
//         24000
//     ),
//     little
// ]);




// const base64 = wav.toString("base64");

// fs.writeFileSync("raw_test.wav", wav);

// console.log("WAV size:", wav.length);
// console.log("Base64 length:", base64.length);

// return {
//     audio: base64,
//     mimeType: "audio/wav"
// };
// //console.log("Mime:", audioPart.mimeType);

//         // const wav =
//         // Buffer.concat([

//         //     createWavHeader(
//         //         little.length,
//         //         24000
//         //     ),

//         //     little

//         // ]);
//         //  fs.writeFileSync(
//         //  "raw_test.wav",
//         //     wav
//         //     );




//         // console.log(
//         //     "WAV size:",
//         //     wav.length
//         // );

// }
//     catch(error){


//         console.error(
//             "Speech generation error:",
//             error.message
//         );


//         throw error;

//     }

// }



// module.exports = {
//     generateSpeech
// };