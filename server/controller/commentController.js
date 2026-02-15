const Comment=require("../models/comments-model");
const Post=require("../models/Post-model");

const addComment =async(req, res)=>{
try {
    const { postId }= req.params;
    const { text } = req.body;
    
  
        
        if (!text) {
          return res.status(400).json({ message: "Comment text is required" });
        }
    
        const post= await Post.findById(postId);
         if (!post) {
          return res.status(404).json({ message: "Post not found" });
        }
        const comment= new Comment({
            post:postId,
            user:req.user._id,
            text,
        })

        await comment.save()
    
            res.status(201).json(comment);
  
} catch (error) {
        res.status(500).json({ message: error.message });

}
}

const getComments= async(req, res)=>{
try {
        const {postId}=req.params;
        const comments= await Comment.find({post:postId})
        .populate("user", "name profileImage")
         .sort({ createdAt: -1 });


 res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }

}

module.exports={
    getComments,
    addComment
}