const express = require("express");
const router= express.Router()
const user = require("../controller/authController")
const authMiddelware = require("../authMiddelware/authMiddleware");
const upload = require("../authMiddelware/upload");

router.get("/get", authMiddelware, user.profile);
router.put("/update-user", authMiddelware, upload.single("profile"), user.updateProfile);



module.exports=router;