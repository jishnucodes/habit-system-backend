import analyticsService from '../services/analyticsService.js';

const getStats = async (req, res) => {
    try {
        const stats = await analyticsService.getUserStats(req.user.id);
        res.status(200).json(stats);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching analytics' });
    }
};

export default {
    getStats,
};
