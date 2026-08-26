const mongoose=require("mongoose")

const userSchema=new mongoose.Schema({
    
    username:{
        type:String,
        unique:[true,"username already taken"],
        required:true,
    },
    email:{
        type:String,
        unique:[true,"Account already exists with this email addresss"],
        required:true,
    },password:{
        type:String,
        
        required:true,
    },
    role:{
        type:String,
        enum:["normal","author"],
        default:"normal",
        required:true
    },
})

const User=mongoose.model("user",userSchema)

module.exports=User