import express from 'express';
const router = express.Router();
import { getRoutines, createRoutine, addHabitToRoutine } from '../controllers/routineController.js';
import { protect } from '../middlewares/authMiddleware.js';

router.route('/')
    .get(protect, getRoutines)
    .post(protect, createRoutine);

router.post('/:id/habits', protect, addHabitToRoutine);

export default router;
