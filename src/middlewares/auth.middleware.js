import { User } from "../models/user.model.js";
import { ApiError } from "../utils/apiErrors.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken"

export const verifyJwt = asyncHandler(async(req,_,next)=>{

    try {
        const token = req.cookies?.accessToken || req.header("Authorizition")?.replace("bearer ","")
        console.log(token);
        console.log(token === undefined);
        
        if(token === undefined){
            console.log("throwing the error");
            throw new ApiError(401,"Unauthorized request")
        }
    
        const decodedToken = jwt.verify(token,process.env.ACCESS_TOKEN_SECRET)
    
        const user = await User.findById(decodedToken._id).select("-password -refreshToken")
        console.log("reached");
        
    
        if(!user){
            throw new ApiError(404,"Invalid access Token!!")
        }
    
        req.user = user
        next()  
    } catch (error) {
        throw new ApiError(401,"Invalid access Token")
    }
}) 