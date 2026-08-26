function pcmToWav(pcmData, sampleRate = 24000) {


    // Convert Gemini L16 big endian PCM
    // to WAV little endian PCM

    const littleEndianPCM = Buffer.alloc(
        pcmData.length
    );


    for(let i = 0; i < pcmData.length; i += 2){

        littleEndianPCM[i] =
            pcmData[i + 1];


        littleEndianPCM[i + 1] =
            pcmData[i];

    }




    const wavHeader = Buffer.alloc(44);


    const byteRate = sampleRate * 2;



    wavHeader.write("RIFF",0);

    wavHeader.writeUInt32LE(
        36 + littleEndianPCM.length,
        4
    );


    wavHeader.write("WAVE",8);



    wavHeader.write("fmt ",12);


    wavHeader.writeUInt32LE(
        16,
        16
    );


    // PCM format

    wavHeader.writeUInt16LE(
        1,
        20
    );


    // mono

    wavHeader.writeUInt16LE(
        1,
        22
    );


    // sample rate

    wavHeader.writeUInt32LE(
        sampleRate,
        24
    );


    // byte rate

    wavHeader.writeUInt32LE(
        byteRate,
        28
    );


    // block align

    wavHeader.writeUInt16LE(
        2,
        32
    );


    // bits per sample

    wavHeader.writeUInt16LE(
        16,
        34
    );



    wavHeader.write("data",36);


    wavHeader.writeUInt32LE(
        littleEndianPCM.length,
        40
    );




    return Buffer.concat([

        wavHeader,

        littleEndianPCM

    ]);

}



module.exports = pcmToWav;