import mongoose from "mongoose";

const bookSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    author:{
        type:String,
        required:true,
    },
    genre:{
        type:String,
    },
    publishedYear:{
        type:Number,
    },
    price:{
        type:Number,
    },
    description:{
        type:String,
    },
    createdAt:{
        type:Date,
        default:Date.now,
    },
});

const Book=mongoose.model("Book",bookSchema);

export default Book;