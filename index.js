import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import habitRoutes from './routes/habitRoutes.js';
import routineRoutes from './routes/routineRoutes.js';
import habitLogRoutes from './routes/habitLogRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Habit System Backend is running!');
});

app.use('/api/users', authRoutes);
app.use('/api/habits', habitRoutes);
app.use('/api/routines', routineRoutes);
app.use('/api/analytics', (await import('./routes/analyticsRoutes.js')).default);
app.use('/api/gamification', (await import('./routes/gamificationRoutes.js')).default);

// Re-route into habitLogRoutes
app.use('/api/habits/:habitId/logs', habitLogRoutes);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
