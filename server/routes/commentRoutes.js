const express = require("express");
const router=express.Router();
const authMiddleware = require("../authMiddelware/authMiddleware");
const {getComments, addComment}=require("../controller/commentController");

router.post("/addcomment/:postId", authMiddleware, addComment);
router.get("/getcomment/:postId", authMiddleware, getComments);

module.exports=router;
