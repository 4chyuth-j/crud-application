import bcryptjs from 'bcryptjs'

import {User} from '../models/user.model.js';
import {generateTokenAndSetCookie} from '../utils/generateTokenAndSetCookie.js'

export const signup = async (req, res) => {
    const {email,password,name} = req.body;
    try {
        if(!email || !password || !name){
            throw new Error("All fields are required");
        }

        const userAlreadyExists = await User.findOne({email});
        if(userAlreadyExists){
            return res.status(400).json({success:false, message:"User already exists"})
        }

        const hashedPassword = await bcryptjs.hash(password,10);
        const user = new User({
            name,
            email,
            password:hashedPassword,
        });

        await user.save();

        //jwt
        generateTokenAndSetCookie(res,user._id);

        res.status(201).json({
            success:true,
            message:"User created successfully",
            user:{
                ...user._doc,
                password:undefined,
            }
        })

    } catch (error) {
        res.status(400).json({success:false, message:error.message});
    }
}

export const login = async (req, res) => {
    const {email,password} = req.body;
    try {
        if(!email || !password){
            return res.status(400).json({success:false,message:"All fields are required"});
        }

        const user = await User.findOne({email}).select("+password");

        if(!user){
            return res.status(400).json({success:false, message:"Invalid User Email"});
        }

        const isPasswordValid = await bcryptjs.compare(password,user.password);

        if(!isPasswordValid){
            return res.status(400).json({success:false, message:"Invalid password"});
        }

        generateTokenAndSetCookie(res,user._id);

        res.status(200).json({
            success:true,
            message:"Logged in successfully",
            user:{
                ...user._doc,
                password:undefined,
            },
        });

    } catch (error) {
        res.status(400).json({success:false, message:error.message});
        console.log(error);
    }
}

export const logout = async (req, res) => {
    try {
        res.clearCookie("token");
        res.status(200).json({success:true, message:"Logged Out successfully."});
    } catch (error) {
        res.status(400).json({success:false, message:error.message});
    }
}

export const checkAuth = async (req,res) => {
    try {
        const user = await User.findById(req.userId);

        if(!user){
            return res.status(400).json({success:false, message:"User not found"});
        }

        res.status(200).json({
            success:true,
            user
        });
    } catch (error) {
        res.status(400).json({success:false, message:error.message});
        console.log(error);
    }
}