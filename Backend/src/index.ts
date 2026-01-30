import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import {connectDB} from './config/db';
import authRoutes from './routes/Auth';
import cartRoutes from './routes/CartRoutes';
import orderRoutes from './routes/OrderRoutes';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

connectDB();
app.use('/api', authRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));