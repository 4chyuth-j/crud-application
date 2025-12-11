import { User } from "../models/user.model.js";

export const verifyAdmin = async (req,res,next) => {
    try {

        const user = await User.findById(req.userId);
        if(!user || user.role!=='admin'){
            return res.status(403).json({
                success:false,
                message:"Access denied - Admin only",
            });
        }

        next();

    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
}