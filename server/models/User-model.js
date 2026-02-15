const  mongoose = require("mongoose");
const bcrypt= require("bcryptjs")

const UserSchema= new mongoose.Schema({
    name:{
        type:String,
        required: true,
    },
    age :{
        type:Number,
    
    },
    email:{type:String, require:true, unique:true, lowercase: true },
    password:{type:String, required:true, minlength:4, select:false},
    profileImage:{
        type:String,
        default:"",
    }

},

{timestamps:true}
);
// hash password
UserSchema.pre('save', async function(next){
if(!this.isModified('password')){
    return next()
}
this.password = await bcrypt.hash(this.password,10);
next();
})

// compare password
UserSchema.methods.comparePassword = async function(enteredPassword){
    return await bcrypt.compare(enteredPassword,this.password);
}


    const User=mongoose.model("User", UserSchema);

    module.exports=User;