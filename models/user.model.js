import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username : {
        type : String,
        required : true,
        unique : true,
    },
    email : {
        type : String,
        required : true,
        unique : true,
    },
    password : {
        type : String,
        required : true,
    },
    address : {
        type : String,
        required : true,
    },
    avatar : {
        type : String,
        default : "ProfileIcon.jpg"
    },
    role : {
        type : String,
        default : "user",
        enum : ["user", "admin"],
    },
    favourities : [
       { 
        type : mongoose.Types.ObjectId,
        ref : "book",
       },
    ],
    cart : [
        {
            type : mongoose.Types.ObjectId,
            ref : "book",
        },
    ],
    orders : [
        {
            type : mongoose.Types.ObjectId,
            ref : "book",
        },
    ],
},
{timestamps: true}
);

export const User = mongoose.model("user",userSchema);