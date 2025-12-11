import express from 'express';

import { verifyToken } from '../middleware/verifyToken.js';
import { getMyProfile,updateProfile,uploadProfileImage } from '../controllers/user.controller.js';
import { upload } from '../utils/multer.js';

const router = express.Router();

router.get('/me',verifyToken,getMyProfile);
router.put('/update',verifyToken,updateProfile);
router.put('/upload-image',verifyToken,upload.single("image"),uploadProfileImage);


export default router;