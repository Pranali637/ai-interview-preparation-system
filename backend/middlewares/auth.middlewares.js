const jwt=require("jsonwebtoken")
const BlackListToken = require("../models/blacklist.models")

async function authChecking(req,res,next){
    const token=req.cookies?.token
    
    try{
        if(!token) return res.status(401).json({"msg":"Login first"})
            //verify first , token is blackListed or not 
        const isBlackListed=await BlackListToken.findOne({token})
        if(isBlackListed) return res.status(401).json({"msg":"token is BlackListed"})
        
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        req.user=decoded
        next()
    }
    catch(err){
    return res.json({"err":err})
    
    }
     
}

module.exports={authChecking}