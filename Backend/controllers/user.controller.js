import { User } from "../models/user.model.js";

export const getMyProfile = async (req,res) => {
    try {
         const user = await User.findById(req.userId);
         res.status(200).json({ success: true, user });
    } catch (error) {
        res.status(400).json({success:false, message:error.message});
    }
}

export const updateProfile = async (req,res) => {
    const {name,personalInfo} = req.body;
    try {
        if(!personalInfo || personalInfo.length<8){
            return res.status(400).json({
                success:false,
                message:"Insufficient content length"
            });
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.userId,
            {
                name,
                personalInfo
            },
            {new:true}
        );

        res.status(200).json({
            success:true,
            message:"Profile updated",
            user:updatedUser,
        })
        
    } catch (error) {
        res.status(400).json({success:false, message:error.message});
    }
}

export const uploadProfileImage = async (req,res) => {
    try {

        const imagePath = `/uploads/${req.file.filename}`;

        const user = await User.findByIdAndUpdate(
            req.userId,
            {profileImage:imagePath},
            {new:true}
        );

        res.status(200).json({
            success: true,
            message: "Image uploaded",
            user
        });
        
    } catch (error) {
        res.status(400).json({success:false, message:error.message});
    }
}


