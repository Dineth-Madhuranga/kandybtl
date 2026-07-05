import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'KandyBTL API is running', timestamp: new Date().toISOString() });
});

// ─── Future Route Mounting Points ───
// import contactRoutes from './routes/contact.js';
// import projectRoutes from './routes/projects.js';
// app.use('/api/contact', contactRoutes);
// app.use('/api/projects', projectRoutes);

app.listen(PORT, () => {
  console.log(`KandyBTL API running on port ${PORT}`);
});
