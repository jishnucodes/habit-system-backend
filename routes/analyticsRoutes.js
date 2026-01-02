import express from 'express';
const router = express.Router();
import analyticsController from '../controllers/analyticsController.js';
import { protect } from '../middlewares/authMiddleware.js';

router.get('/', protect, analyticsController.getStats);

export default router;
