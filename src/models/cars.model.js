import mongoose, { model, Schema } from "mongoose";

const carSchema = new Schema({
    title:{
        type:String,
        require:true,
        trim:true
    },
    carStatus:{
        type:String,
        require:true,
        enum:["Used","New","Porche Approved Pre-Owned"]
    },
    tags:{
        type:[String],
        default:[]
    },
    origin:{
        type:String,
        required:true,
        trim:true,
        default:"India"
    },
    price:{
        type:String,
        required:true,
        trim:true,
    },
    photoes:{
        type:[String],
        default:[]
    },
    isBooked:{
        type:Boolean,
        default:false
    },
    bookedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        default:null
    },
    acceleration:{
        type:String,
        required:true
    },
    topSpeed:{ 
        type:String,
        required:true
    },
    interiorColor:{
        hex: { type: String, required: true, match: /^#([0-9A-F]{3}){1,2}$/i }, 
        name: { type: String, required: true }
    },
    exteriorColor:{
        hex: { type: String, required: true, match: /^#([0-9A-F]{3}){1,2}$/i }, 
        name: { type: String, required: true }
    }
},{timestamps:true})

export const Car = model("Car",carSchema)