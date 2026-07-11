import express from 'express';
import { addCredits, getPublishedImages, getUser, loginUser, registerUser } from '../controllers/userController.js';
import { protect } from '../middlewares/auth.js';

const userRouter = express.Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
userRouter.get('/data', protect, getUser);
userRouter.post('/add-credits', protect, addCredits);
userRouter.get('/published-images', protect, getPublishedImages);

export default userRouter;