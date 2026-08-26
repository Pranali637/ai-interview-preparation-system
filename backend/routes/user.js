const express=require("express")

const {registerUserController, LoginController, tokenBlacklisting, getMeController} =require("../controllers/user.controllers")
const {authChecking} = require("../middlewares/auth.middlewares")

const router=express.Router()

router.post("/signup",registerUserController)

router.post("/login",LoginController)

router.get("/logout",tokenBlacklisting)

router.get("/getme",authChecking,getMeController)


module.exports=router