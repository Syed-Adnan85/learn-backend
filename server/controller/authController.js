const User = require("../models/User-model");
const jwt = require("jsonwebtoken");
const fs= require("fs");
const path= require("path");
const mongoose= require("mongoose")

const generateToken = (userId)=>{
 return jwt.sign(
  {id:userId},
  process.env.JWT_SECRET,
  {expiresIn: process.env.JWT_EXPIRE}
 )
}

exports.signup = async(req, res)=>{
  try {
    const {name, age, email, password}= req.body
    const existingEmail= await User.findOne({email})
    if(existingEmail){
      return res.status(400).json({
           success:false,
           message: "user already exist with this email" 
      })
    }
    const newUser= await User.create({
      name, 
      age,
      email,
      password
    })

    const token= generateToken(newUser._id)
    res.status(201).json({
      success:true,
      message:"signUp successfully",
      token,
      data:newUser
    })

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });

  }
}

exports.login= async(req,res)=>{
 try {
   const {email, password}=req.body

  if(!email || !password){
    return res.status(400).json({
        message: 'Please provide email and password'
    })
  }

  const user = await User.findOne({email}).select("+password");
          if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }
    const checkPass= await user.comparePassword(password);
      if (!checkPass) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }
    token = generateToken(user._id)

       res.status(200).json({
            success: true,
      message: 'Login successful',
      token,
      data:user
    })
    
 }  catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}

exports.profile= async(req, res) =>{
  try {

    const userInfo= await User.aggregate([
      {
        $match:{
          _id: new mongoose.Types.ObjectId(req.user.id)
        }
      },
      {
        $lookup:{
          from: "posts",
          localField:"_id",
          foreignField:"author",
          as:"posts"
        },
       
      },
      {
        $addFields: {
          postCount:{$size: "$posts"},
        
        }
      },
      {
        $project:{
          password:0,
          _v:0
        }
      }
    ])
        res.status(200).json({
      success: true,
      user:userInfo[0]
    });
  } catch (error) {
       res.status(500).json({
      success: false,
      message: error.message
    });
  }
}

exports.updateProfile= async(req, res)=>{
try {
  const userId=req.user.id;

  const {name, email, age, password}=req.body

  const user= await User.findById(userId).select("+password")

  if(!user){
     return res.status(404).json({
        success: false,
        message: "User not found",
      });
  }

    if(req.file){
      if(user.profileImage){
        const oldImage= path.join(
          __dirname,
          "..",
          "uploads",
          "profiles",
          user.profileImage
        );
        if(fs.existsSync(oldImage)){
          fs.unlinkSync(oldImage);
        }
      }

      user.profileImage= req.file.filename;
    }

  if(email && email !== user.email){
    const existingEmail= await User.findOne({email});
    if(existingEmail){
     return res.status(400).json({
          success: false,
          message: "Email already in use",
        });
    }
    user.email=email;
  }

      if (name) user.name = name;
    if (age) user.age = age;
    if (password) user.password = password;

    await user.save();

     res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: user,
    });
  
} catch (error) {
  res.status(500).json({
      success: false,
      message: error.message,
    });
}
}