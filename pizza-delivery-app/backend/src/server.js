import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';

import authRoutes from './routes/api/auth.js';
import inventoryRoutes from './routes/api/inventory.js';
import { authMiddleware } from './middleware/authMiddlewar.js';
import { adminCheck } from './middleware/adminCheck.js';

const app = express();

app.use(helmet());

const corsOptions = {
    origin: process.env.NODE_ENV === 'production' 
        ? 'https://your-production-domain.com'
        : 'http://localhost:5173',
    methods :['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions));

app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

app.use(mongoSanitize());

app.use('/api/auth', authRoutes);
app.use('/api/inventory', authMiddleware, adminCheck, inventoryRoutes);