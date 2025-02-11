import { asyncHandler } from "../utils/asyncHandler.js";
import { Car } from "../models/cars.model.js";
import { ApiError } from "../utils/apiErrors.js";
import { ApiResponse } from "../utils/apiResponse.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { isValidObjectId } from "mongoose";


const addCar = asyncHandler(async (req,res)=>{
    // console.log(req.files);

    console.log("reached at the function");
    
    if(!req.reqVerified){
        throw new ApiError(404,"Unauthorized admin req")
    }

    const {title,carStatus,tags,origin,price,acceleration,topSpeed,interiorColor,exteriorColor} = req.body

    let convertedTags
    if (typeof tags === "string" && tags.startsWith("[")) {
        convertedTags = JSON.parse(tags);
    }
    console.log(convertedTags);
    console.log(typeof interiorColor);
    console.log(interiorColor);
    
    
    

    let convertedInteriorColor
    if (typeof interiorColor === "string" && interiorColor.startsWith("{")) {
        convertedInteriorColor = JSON.parse(interiorColor);
    }


    console.log("converted" + typeof convertedInteriorColor);
  
    

    let convertedExteriorColor
    if (typeof exteriorColor === "string" && exteriorColor.startsWith("{")) {
        convertedExteriorColor = JSON.parse(exteriorColor);
    }
    
    if(!req.files.length){
        throw new ApiError(500,"Error while uploading your images")
    }

    if(![title,carStatus,origin,price,acceleration,topSpeed].every(item => item.length > 0)){
        throw new ApiError(404,"please provide all the fields")
    }

    const imagesUrls = req.files.map(item => item.path)
    let cloudinaryUrls

    try {
        const cloudinaruResponses = await Promise.all(imagesUrls.map(async (path)=> {
            return await uploadOnCloudinary(path)
        }))

        cloudinaryUrls = cloudinaruResponses.map(response => response.url)
    } catch (error) {
        throw new ApiError(500,"Error while uploading on cloudinary")
    }

    console.log("document creation start");
    console.log(title);
    console.log(carStatus);
    console.log(convertedTags);
    console.log(origin);
    console.log(price);
    console.log(cloudinaryUrls);
    console.log(topSpeed);
    console.log(acceleration);
    console.log(convertedExteriorColor);
    console.log(convertedInteriorColor);
    
    let car
    try {
         car = await Car.create({
            title,
            carStatus,
            tags:convertedTags,
            origin,
            price,
            photoes:cloudinaryUrls,
            topSpeed,
            acceleration,
            interiorColor:convertedInteriorColor,
            exteriorColor:convertedExteriorColor
        }) 
    } catch (error) {
        console.log(error);
        throw new ApiError(500,"error while making doc")
    }
    console.log("document created");
    

    if(!car){
        throw new ApiError(500,"error while booking your car to website")
    }


    return res.status(200)
    .json(new ApiResponse(200,car,"car is ready to sell on the website"))

})


const getAllCars = asyncHandler(async (req,res)=>{

    const cars = await Car.find()

    if(!cars.length){
        throw new ApiError(400,"No cars avaliable for you to buy")
    }

    return res.status(200)
    .json(new ApiResponse(200,cars,"cars fetched successfully"))
})

const getCarByID = asyncHandler(async (req,res)=>{

    const {carId} = req.params

    if(!isValidObjectId(carId)){
        throw new ApiError(400,"Please provide proper car id")
    }

    const car = await Car.findById(carId)

    if(!car){
        throw new ApiError(404,"Car not found")
    }

    
    return res.status(200)
    .json(new ApiResponse(200,car,"car fetched successfully"))
})

const bookCar = asyncHandler(async(req,res)=>{

    const userId = req.user._id
    const {carId} = req.params

    if(!isValidObjectId(carId)){
        throw new ApiError(400,"Please provide proper car id")
    }
    
    const car = await Car.findById(carId)

    if(!car){
        throw new ApiError("404","Car not found")
    }

    const booked = await Car.findByIdAndUpdate(carId,{
        isBooked:true,
        bookedBy:userId
    },{new:true})

    if(!booked){
        throw new ApiError(500,"Error while booking your car")
    }

    return res.status(200)
    .json(new ApiResponse(200,booked,"The car is booked for you."))
})


const unbookCar = asyncHandler(async(req,res)=>{
    const userId = req.user._id
    const {carId} = req.params

    if(!isValidObjectId(carId)){
        throw new ApiError(400,"Please provide proper car id")
    }
    
    const car = await Car.findById(carId)

    if(!car){
        throw new ApiError("404","Car not found")
    }

    if(car.bookedBy.toString() !== userId.toString()){
        throw new ApiError(400,"This car is never booked by you.")
    }

    const updated = await Car.findByIdAndUpdate(carId,
        {
            isBooked:false,
            bookedBy:null
        },
        {
            new:true
        }
    )

    if(!updated){
        throw new ApiError(500,"Error while unbooking your car")
    }

    return res.status(200)
    .json(new ApiResponse(200,updated,"car unbooked successfully"))

})



export {addCar,getAllCars,getCarByID,bookCar,unbookCar}

