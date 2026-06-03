import mongoose, { Schema } from 'mongoose';

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        unique:[true, "Username already taken"],
        required:true,
    },
    email:{
        type:String,
        unique:[true, "Accoutnt already exist with this email id"],
        required:true,
    },
    password:{
        type:String,
        required:true,
    }
})

const userModel  =  mongoose.model("user",userSchema);
export default userModel;