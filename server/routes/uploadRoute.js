const express =require("express");
const upload =require("../authMiddelware/upload")
const router=express.Router();

router.post("/upload", upload.single("profile"), (req,res)=>{
    try {
        res.status(200).json({
            message:"file uploaded",
            file:req.file,
        })
    } catch (error) {
            res.status(500).json({ error: error.message });

    }
})

module.exports=router;