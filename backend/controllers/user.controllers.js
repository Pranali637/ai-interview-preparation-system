const User=require("../models/user.models.js")
const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken");
const BlackListToken=require("../models/blacklist.models.js")

async function registerUserController(req,res){
    const {username,email,password,role}=req.body;
    if(!email ||!username ||!password){
    return res.status(400).json({
        message:"Please provide name,username,email and password"
    })
    }
    const isUerExists=await User.findOne({
      $or:[{username},{email}]
    })
    if(isUerExists){
      return res.status(400).json({
        message:"user already exists with this email or username"
      }) 
    }
    const hashPassword=await bcrypt.hash(password,10)
    const user=await User.create({username,password:hashPassword,email,role})
    const payload={
      id:user._id,
      username:user.username,
      email:user.email,
      role:user.role
    }
    const token=jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"1d"})
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none"
    })
    return res.status(201).json({msg:"user registered successfully",payload})
}

async function LoginController(req,res){
    const {password,email,role}=req.body
    if(!password || !email){
      return res.json({"msg":"provide each field"})
    }
    const user=await User.findOne({email})
    if(!user){
      return res.json({"msg":"failure"})
    }
    const hashLoginPass=await bcrypt.compare(password,user.password) 
    if(!hashLoginPass){
      return res.json({"msg":"failure"})
    }
    const payload={
      id:user._id,
      name:user.name,
      username:user.username,
      email:user.email,
      role:user.role
    }
    const token=jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"1d"})
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none"
    })
    console.log("user:",payload);
    return res.status(200).json({
      "msg":"user LoggedIn successfully",
      user:payload
    })
}

async function tokenBlacklisting(req, res) {
    try {
      const token = req.cookies?.token;
      if (token) await BlackListToken.create({ token });
      res.clearCookie("token");
      return res.status(200).json({ msg:"User logged out successfully" });
    } catch (error) {
      return res.status(500).json({ msg:"Logout failed", error:error.message });
    }
}

async function getMeController(req,res){
    const user=await User.findById(req.user.id)
    return res.status(201).json({"msg":"user get details successfully",
      "user":{
       _id:user.id,
       name:user.name,
       username:user.username,
       email:user.email
    }})
}
module.exports={registerUserController,LoginController,tokenBlacklisting,getMeController}