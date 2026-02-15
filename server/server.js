//import express 
const express= require ('express');

const cookiesParser = require("cookie-parser");
require("dotenv").config();
const connectDB =require("./config/db");

const cors =require("cors")


// create app 
const app= express();

app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use(cookiesParser());

const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const productRoutes =require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");
const upladRoutes= require("./routes/uploadRoute");
const commentRoutes= require("./routes/commentRoutes");

app.use(cors({
  origin: "*",
  credentials: true                
}));

// connect mongo db
connectDB();

// mongoose.connect(process.env.MONGO_URI).then(()=>{
//     console.log("mongodb conected");
// }).catch((err=> console.log("error connecting:",err) ));


// define route
app.get('/',(req, res)=>{
    res.send("hello backend ");
});

app.get('/about-me', (req, res)=>{
res.send('<h1>hey iam syed adnan</h1>');
});


app.use("/auth", authRoutes);
app.use("/post", postRoutes);
app.use("/user", userRoutes);
app.use("/product", productRoutes);
app.use("/api",upladRoutes);
app.use("/comment", commentRoutes);

// app.get('/user',(req, res)=>{
// res.send(users);
// });

// app.get('/user/:id',(req, res)=>{
//    const userId= parseInt(req.params.id);
//   const user= users.find(u => u.id===userId);
//         if(user)
//             res.send(user);
//         else
//             res.send("user not found");
// });

// app.post('/users-add',(req, res)=>{
//     const {name, age}=req.body;
//     const newuser={id:users.length+1, name, age};
//     users.push(newuser);
//     res.status(200).json(newuser);
// });

// app.delete('/user-delete/:id',(req,res)=>{
//     const userId = parseInt(req.params.id);
//     users=users.filter(u=> u.id !== userId);
//     res.json({message:"user deleted"});
// })


//start server
const PORT = process.env.PORT || 5000;
app.listen(PORT , ()=>{
    console.log("server is running on port",{PORT});
})