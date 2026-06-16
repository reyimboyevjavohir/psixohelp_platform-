import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env.js';
import { apiRouter } from './routes/index.js';
import { errorMiddleware, notFoundMiddleware } from './middleware/error.middleware.js';

export const app = express();

const allowedOrigins = [
  env.CLIENT_URL,
  'https://psixo.uz',
  'https://www.psixo.uz',
  'http://localhost:3000',
].filter(Boolean);

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('CORS: ruxsat berilmagan manzil'));
    }
  },
  credentials: true,
}));
app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));

app.use('/api', apiRouter);
app.use(notFoundMiddleware);
app.use(errorMiddleware);
