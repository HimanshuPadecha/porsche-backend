import { User } from "../models/user.model.js";
import { ApiError } from "../utils/apiErrors.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from "jsonwebtoken"

export const verifyAuthJwt = asyncHandler(async(req,_,next)=>{

    try {
        const token = req.cookies?.adminAccessToken || req.header("Authorizition")?.replace("bearer ","")
        console.log(token);
        // console.log(token === undefined);
        
        if(token === undefined){
            console.log("throwing the error");
            throw new ApiError(401,"Unauthorized request")
        }
    
        const decodedToken = jwt.verify(token,process.env.ACCESS_TOKEN_SECRET)
    
        // const admin = await User.findById(decodedToken._id).select("-password -refreshToken")

        if(decodedToken.key !== process.env.ADMIN_SECRET_KEY)
        {
            throw new ApiError(406,"The token is invalid")
        }
        console.log("reached");
    
        req.reqVerified = true
        next()  
    } catch (error) {
        throw new ApiError(401,"Invalid access Token")
    }
}) 