const mongoose= require("mongoose");

const productSchema= new mongoose.Schema({
    name:{
        type:String,
        requied:true,
    },
    category:{
        type:String,
        required:true
    },
    description:{
        type:String,
    },
    price:{
        type:Number,
        required:true
    },
    owner:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
       
    },

},{timestamps:true});

const productModel= mongoose.model("Product", productSchema);
module.exports=productModel;