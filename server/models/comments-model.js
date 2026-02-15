
 const mongoose = require("mongoose")

const commentSchema= new mongoose.Schema({
    post:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Post",
        require:true,
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        require:true },
         text: {
      type: String,
      required: true,
      trim: true,
      maxLength: 500,
    },
 },
  { timestamps: true }
);

const Comment=mongoose.model("Comment", commentSchema);

module.exports=Comment;