import express from 'express';

import { getAllUsers,searchUsers,updateUserByAdmin, deleteUser, searchUserById } from '../controllers/admin.controller.js';
import { verifyToken } from '../middleware/verifyToken.js';
import {verifyAdmin} from '../middleware/verifyAdmin.js';

const router = express.Router();

router.get('/users',verifyToken, verifyAdmin, getAllUsers);
router.get('/user/:userId',verifyToken,verifyAdmin,searchUserById);
router.get('/search',verifyToken, verifyAdmin, searchUsers);
router.put('/update/:userId',verifyToken, verifyAdmin, updateUserByAdmin);
router.delete('/delete/:userId',verifyToken, verifyAdmin, deleteUser);

export default router;