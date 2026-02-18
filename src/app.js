import express from 'express';
import cors from 'cors';
import config from './config/security.js';
import authController from './auth/authController.js';
import protectedController from './api/protectedController.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', app: config.app.name });
});

app.use('/test', authController);
app.use('/api/protected', protectedController);

app.get('/', (req, res) => {
  res.json({
    message: 'Lovinity B2B Platform API',
    version: '1.0.0',
  });
});

export default app;
