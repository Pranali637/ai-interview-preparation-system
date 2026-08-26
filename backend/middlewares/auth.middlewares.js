const jwt=require("jsonwebtoken")
const BlackListToken = require("../models/blacklist.models")

async function authChecking(req,res,next){
    const token=req.cookies?.token
    
    try{
        if(!token) return res.status(404).json({"msg":"Login first"})
            //verify first , token is blackListed or not 
        const isBlackListed=await BlackListToken.findOne({token})
        if(isBlackListed) return res.status(401).json({"msg":"token is BlackListed"})
        
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        req.user=decoded
    }
    catch(err){
    return res.json({"err":err})
    
    }
     next()
}

module.exports={authChecking}