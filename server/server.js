import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './configs/db.js';
import userRouter from './routes/userRoutes.js';
import chatRouter from './routes/chatRoutes.js';
import messageRouter from './routes/messageRoutes.js'; // Add this
import creditRouter from './routes/creditRoutes.js';
import { stripeWebhook } from './controllers/webhook.js';

const app = express(); // Only once!

await connectDB();

// Stripe webhook
app.post('/api/stripe', express.raw({type: 'application/json'}), 
stripeWebhook)

// middlewares
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => res.send('Server is Live!')); // Fixed quotes
app.use('/api/user', userRouter);
app.use('/api/chat', chatRouter);
app.use('/api/message', messageRouter);
app.use('/api/credit', creditRouter)

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`); // Fixed template literal
});