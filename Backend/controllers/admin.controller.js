import { User } from "../models/user.model.js";

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({role:"user"});

        res.status(200).json({
            success: true,
            users
        });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
}

export const searchUserById = async (req,res) => {
    try {
        const {userId} = req.params;
        const user = await User.find({
            role:"user",
            _id:userId,
        });

        if(!user){
            return res.status(400).json({success:false, message:"invalid user"});
        }

        res.status(200).json({
            success:true,
            user:user[0]
        });
        
    } catch (error) {
         res.status(400).json({ success: false, message: error.message });
    }
}

export const searchUsers = async (req, res) => {
    try {
        const { query } = req.query;

        const users = await User.find({
            role: "user",
            $or: [
                { name: { $regex: query, $options: "i" } },
                { email: { $regex: query, $options: "i" } },
            ]
        });

        res.status(200).json({ success: true, users });

    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
}

export const updateUserByAdmin = async (req, res) => {
    try {
        const { userId } = req.params;

        const updatedUser = await User.findByIdAndUpdate(userId,
            req.body, //this can have name , email or even personalInfo
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: "Profile updated",
            user: updatedUser,
        })

    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
}

export const deleteUser = async (req, res) => {
    try {
        const { userId } = req.params;
        await User.findByIdAndDelete(userId);

        res.status(200).json({ success: true, message: "User deleted" });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
}