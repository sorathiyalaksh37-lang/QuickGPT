import express from 'express';
import { addCreditsDirect, getPlans, purchasePlans } from '../controllers/creditController.js';
import { protect } from '../middlewares/auth.js';

const creditRouter = express.Router();

creditRouter.get('/plan', getPlans);
creditRouter.post('/purchase', protect, purchasePlans);
creditRouter.post('/add-direct', protect, addCreditsDirect);

export default creditRouter;