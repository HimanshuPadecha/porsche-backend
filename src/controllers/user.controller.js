import { ApiError } from "../utils/apiErrors.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { User } from "../models/user.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import jwt from "jsonwebtoken"
import mongoose from "mongoose";
import { ApiResponse } from "../utils/apiResponse.js";


const registerUser = asyncHandler(
    async (req,res)=>{
        const {email,password} = req.body
        console.log(req.body);
        
        console.log(email);
        console.log(password);
        
        if(!email || !password) {
            throw new ApiError(404,"Please enter valid credentials to sign up")
        }

        const userWithSameEmail = await User.findOne({email})

        if(userWithSameEmail){
            throw new ApiError(405,"This email is already taken try another one")
        }

        const user = await User.create({
            email,
            password
        })

        if(!user){
            throw new ApiError(500,"Something went wrong when registering you! please try again")
        }

        return res.status(200)
        .json(
            new ApiResponse(200,user,"You have signed up successfully")
        )
    }
)

const checkBackend = asyncHandler(async (req,res)=>{
    return res.status(200)
    .json(new ApiResponse(200,"The backend is working done","Done"))
})





const loginUser = asyncHandler(
    async(req,res) =>{
        //check email,username and password
        //find with username or emali
        //check the password
        //access token and refresh token
        //send cookies 

        const {email,password} = req.body
        console.log(email);
        console.log(password);
        
        

        if(!email){
            throw new ApiError(400,"Please provide email to login !!")
        }
        console.log("email checked");
        

        const user = await User.findOne({email})
        
        if(!user){
            throw new ApiError(404,"User with provided email not found!!")
        }
        console.log("email searched");


        const isPasswordCorrect = await user.isPasswordCorrect(password)
        console.log(isPasswordCorrect);
        

        if(!isPasswordCorrect){
            throw new ApiError(401,"Invalid crediantials for log in ")
        }

        console.log("token generation started");
        
        const accessToken =  user.generateAccessToken()
        console.log("token generation ended");

        console.log(accessToken);
        

        const newUser = await User.findById(user._id).select("-password")
        console.log(newUser);
        
        const options = {
            httpOnly:true,
            secure:true
        }
        
        return res.status(200)
        .cookie("accessToken",accessToken,options)
        .json(new ApiResponse(200,{
            user:newUser,
            accessToken
        },"user logged in successfully !"))

    }
)

const isLoggedIn = asyncHandler(async(req,res)=>{
  console.log(req.user);
  if(req.user){
    return res.status(200)
    .json(new ApiResponse(200,req.user,"you are logged in"))
  } 
    
})
const logoutUser = asyncHandler(async (req,res)=>{

    const options = {
        httpOnly:true,
        secure:true
    }

    return res.
    status(200)
    .clearCookie("accessToken",options)
    .json(new ApiResponse(200,{},"Logged out successfully "))
})


const generateNewAccessToken = asyncHandler(async(req,res)=>{
    //retrive the refresh token
    //decode the refresh token
    //find user based on decoded token 
    //compare both access tokens 
    //generate access and refresh tokens 
    //send response

    const refreshTokenFromReq = req.cookie.refreshToken || req.body.refreshToken

    if(!refreshTokenFromReq){
        throw new ApiError(403,"refresh token not found")
    }

    const decodedToken = jwt.verify(refreshTokenFromReq,process.env.REFRESH_TOKEN_SECRET)

    const user = await User.findById(decodedToken._id).select("-password -refreshToken")

    if(!user){
        throw new ApiError(404,"User not found with the token")
    }

    if(user.refreshToken !== refreshTokenFromReq){
        throw new ApiError(403,"refresh token from database and req did not match!!")
    }

    const {newRefreshToken,accessToken} = generateAccessAndRefreshTokens(user._id)


    const options = {
        httpOnly:true,
        secure:true
    }
    return res
    .status(200)
    .cookie("refreshToken",newRefreshToken,options)
    .cookie("accessToken",accessToken,options)
    .json(new ApiResponse(200,
        {
            accessToken,
            refreshToken:newRefreshToken
        },
        "New access token generated based on provided refresh token !!!"
    ))

})


export {
    registerUser
    ,loginUser
    ,logoutUser
    ,generateNewAccessToken,
    checkBackend,
    isLoggedIn
}