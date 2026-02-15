const productModel=require("../models/product-model")

const createProduct= async (req, res)=>{
    const {name, category, description, price}= req.body;

    try{
        
   const product= await productModel.create({
        name,
        category,
        description,
        price,

    })
    res.status(201).json({message:"product created", product});
    }
catch(err){
 res.status(500).json({message:"something wrong",err});
}
}
const getProduct= async (req,res)=>{
try{
    const product= await productModel.find()
    res.status(200).json({message:"product fecthed", product});

}
catch(err){
    res.status(500).json("something wrong")
}
}

module.exports= {createProduct, getProduct};