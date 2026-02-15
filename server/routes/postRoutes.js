const express = require("express");
const router=express.Router();
const {createPost, getPost, getPostById, updatePost, deletePost, likePost} = require("../controller/postController");
const authMiddleware = require("../authMiddelware/authMiddleware");
const postUpload = require("../authMiddelware/postFile");
router.post("/create",authMiddleware, postUpload.single("image"),createPost);
router.get("/get",authMiddleware, getPost);
router.get("/get/:id",authMiddleware, getPostById);
router.put("/update/:id",authMiddleware, postUpload.single("image"), updatePost);
router.delete("/delete/:id",authMiddleware, deletePost);
router.post("/:postId/likes", authMiddleware, likePost);


module.exports=router;