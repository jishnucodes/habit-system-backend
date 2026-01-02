import express from 'express';
const router = express.Router();
import gamificationController from '../controllers/gamificationController.js';
import { protect } from '../middlewares/authMiddleware.js';

router.get('/achievements', protect, gamificationController.getAchievements);

export default router;
