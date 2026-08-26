const mongoose=require("mongoose")

async function connectiondb(){
    await  mongoose.connect(process.env.MONGO_URI)
}
module.exports={
    connectiondb
}