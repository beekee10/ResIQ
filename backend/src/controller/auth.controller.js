import express from 'express';
import userModel from '../model/user.model.js'
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import cookie from 'cookie-parser';
import blacklistModel from '../model/blacklist.model.js';


// this is used to take user data {email,username,password} and then register and login user.
// now if we want to register(save a new user). we need to save/crete the user in user 'Model' which we have already created i.e userModel


// register user controller
const registerUser = async (req,res) => {
    const { username, email, password} = req.body;
    if(!username || !email || !password){
        return res.status(400).json({
            message:"Please provide username, email and password"
        })
    }

    const isUserExist = await userModel.findOne({
        $or: [ {username}, {email}]
    })

    if(isUserExist){
        return res.status(400).json({
            message:"Account already exist with this email address or username"
        })
    }

    // creating hash password
    const hashPassword = await bcrypt.hash(password,10);

    const user = await userModel.create({
        username,
        email,
        password:hashPassword   
    })

    // now user is registerd, so we need a token
    const token = jwt.sign(
        {id: user._id, username: user.username},
        process.env.JWT_SECRET,
        { expiresIn:"1d"}
    )

    res.cookie("token",token);

    res.status(201).json({
        message:"User Registered Successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
}



// login user
const loginUser = async(req,res) => {
    const {email,password} = req.body;
    
    const user = await userModel.findOne({email});

    if(!user){
        return res.status(404).json({
            message:"Invalid email or password"
        })
    }

    const isPassword = await bcrypt.compare(password,user.password);

    if(!isPassword){
        return res.status(400).json({
            message:"Invalid email or password",
        })
    }

    const token = jwt.sign(
        {id: user._id, username: user.username},
        process.env.JWT_SECRET,
        { expiresIn:"1d"}
    )

    res.cookie("token",token);

    res.status(201).json({
        message:"User Logged In Successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
    
}


//logout user
const logoutUser = async (req,res) => {
    const token = req.cookies.token
    
    if(token){
        await blacklistModel.create({token})
    }

    res.clearCookie("token")
    res.status(201).json({
        message:"User Logged out Successfully",
    })
}


// get information of the user
const getProfile = async (req,res) =>{

    const user = await userModel.findById(req.user.id);

     res.status(200).json({
        message:"User Details fetched successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email

        }
     })
}


export  { registerUser, loginUser, logoutUser, getProfile};