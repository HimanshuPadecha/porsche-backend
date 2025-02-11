import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken"
import { ApiResponse } from "../utils/apiResponse.js";
import { ApiError } from "../utils/apiErrors.js";



const checkAdmin = asyncHandler(async (req,res)=>{
    return res.status(200)
    .json(new ApiResponse(200,"The admin side is ready","done"))
})

const adminLogin = asyncHandler(async (req,res)=>{
    const {password} = req.body


    if(!password){
        throw new ApiError(404,"Provide the password")
    }

    if(!(password === process.env.ADMIN_PASSWORD)){
        throw new ApiError(405,"The admin password is incorrect")
    }

    const adminAccessToken = generateAdminAccessToken() 

    const options = {
        httpOnly:true,
        secure:true
    }

    return res.status(200).
    cookie("adminAccessToken",adminAccessToken,options)
    .json(new ApiResponse(200,{
        adminAccessToken
    },"The password is correct"))
})

const adminLogout = asyncHandler(async(req,res)=>{

    const options = {
        httpOnly:true,
        secure:true
    }

    return res.
    status(200)
    .clearCookie("accessToken",options)
    .json(new ApiResponse(200,{},"Logged out successfully "))
})

const adminMiddlewareCheck = asyncHandler(async(req,res)=>{
    console.log(req.reqVerified);

    return res.status(200)
    .json(new ApiResponse(200,"The middleware is running successfully","done"))
    
})




const generateAdminAccessToken = ()=>{
    return jwt.sign(
        {
            key:process.env.ADMIN_SECRET_KEY
        },process.env.ACCESS_TOKEN_SECRET,{
            expiresIn:process.env.ACCESS_TOKEN_EXPIRY
        }
    )
} 


export {checkAdmin
    ,adminLogin,
    adminMiddlewareCheck,
    adminLogout
}