import express from 'express';
const router = express.Router({ mergeParams: true }); // Merge params to access habitId
import { createLog, getLogs } from '../controllers/habitLogController.js';
import { protect } from '../middlewares/authMiddleware.js';

router.route('/')
    .get(protect, getLogs)
    .post(protect, createLog);

export default router;
