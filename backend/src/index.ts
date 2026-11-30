import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { apiRouter } from './routes.js';
import { isGeminiConfigured } from './gemini.js';

// Load environment variables from .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

// Middleware configuration
app.use(
  cors({
    origin: CORS_ORIGIN === '*' ? true : CORS_ORIGIN,
    credentials: true
  })
);

// High-capacity payload limits for mobile photo base64 uploads
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

// Logging middleware
app.use((req: Request, _res: Response, next: NextFunction) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

// Root welcome endpoint
app.get('/', (_req: Request, res: Response) => {
  res.json({
    app: 'AI MANTRA — Your Personal AI Cooking Assistant',
    status: 'online',
    docs: '/api/health',
    geminiLive: isGeminiConfigured()
  });
});

// Mount API router
app.use('/api', apiRouter);

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found. Use /api/health to inspect service status.'
  });
});

// Global error handling middleware
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[Global Error Handler]:', err);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'An unexpected server error occurred.'
  });
});

// Start Express server
const server = app.listen(PORT, () => {
  console.log('========================================================');
  console.log(`🍳 AI MANTRA Backend Server running on port ${PORT}`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`🔑 Gemini Configured: ${isGeminiConfigured() ? 'YES (Live AI)' : 'NO (Demo Mode Active)'}`);
  console.log('========================================================');
});

// Handle termination signals
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
  });
});
