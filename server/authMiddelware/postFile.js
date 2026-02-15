const multer=require("multer");
const path= require("path");

const storage= multer.diskStorage({
    destination: function(req, file, cb){
        cb(null, "uploads/postImages");
    },
    filename: function(req, file, cb){
        const uniqename=Math.round(Math.random()* 1E9);
        cb(null, uniqename+path.extname(file.originalname));
    }
});

const postUpload=multer({
    storage,
    limits:{
        fileSize: 5 * 1024 * 1024 
    }
})

module.exports= postUpload;