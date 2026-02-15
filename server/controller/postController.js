const Post = require("../models/Post-model");
const fs = require("fs");
const path = require("path");



const getPost= async (req, res)=>{
    try{
        const Posts= await Post.find().populate("author", "name email profileImage")
         .sort({ createdAt: -1 });
;
        res.json(Posts);    
    } catch{
        res.status(500).json({msg:"something wrong"});
    }
}
const getPostById = async (req, res)=>{
  try {
      const post= await Post.findById(req.params.id).populate("author", "name email");
  if(!post){
    return res.status(400).json({
      message:"Post not found "
    })
  }
  res.json(post);
  } catch (error) {
 res.status(500).json({ error: error.message });
  }


}
const createPost = async (req, res)=>{
    try{
          const  {title, content} = req.body;
    const newPost= new Post({
        title, 
        content,
        image:req.file? req.file.filename : "",
        author:req.user._id

        
    });
    await newPost.save();
    res.status(201).json(newPost);
    } catch (err) {
 res.status(500).json({ error: error.message });
    }



}

const updatePost = async (req, res)=>{
    try{
      const post = await Post.findById(req.params.id);

      if(!post){
        return res.status(404).json({message:"post not found "});

      }
      if(post.author.toString() !== req.user._id.toString()){
        return res.status(403).json({message:"you are not allowed to update this post"})
      }
      if(req.file){
        if(post.image){
          const oldImage= path.join(
            __dirname,
            "..",
            "uploads",
            "postImages",
            post.image
          );
          if(fs.existsSync(oldImage)){
            fs.unlinkSync(oldImage)
          }
        }
        post.image=req.file.filename
      }
       
       post.title = req.body.title || post.title;
    post.content = req.body.content || post.content;

        await post.save();

    res.status(200).json(post);
        
    } catch {
        res.status(500).json({message:"something wrong"})
    }
}

const deletePost = async (req, res)=>{
    try{
        const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }


    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this post",
      });
    }
    if (post.image) {
      const imagePath = path.join(__dirname, "..", "uploads", "postImages", post.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath); 
      }
    }
    await post.deleteOne();

    res.status(200).json({ message: "Post deleted successfully" });
    }
    catch{
        res.status(500).json({message:"something worng"})
    }
}

const likePost= async (req,res)=>{
try {
   const { postId } = req.params;
  const userId= req.user.id;



  const post=await Post.findById(postId);
  if(!post){
  return res.status(404).json({ message: "Post not found" });
  }

  const isLiked= post.likes.includes(userId)

  if(isLiked){
    post.likes=post.likes.filter(
      id=> id.toString() !== userId
    );
  } else{
    post.likes.push(userId);
  }
  await post.save()
    res.status(200).json({
    message: isLiked ? "Post unliked" : "Post liked",
    likesCount: post.likes.length
  });

} catch (error) {
    res.status(500).json({message:"something worng"})
}
  
}
module.exports={createPost, getPost, getPostById, updatePost, deletePost, likePost}