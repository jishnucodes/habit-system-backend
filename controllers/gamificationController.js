import gamificationService from '../services/gamificationService.js';

const getAchievements = async (req, res) => {
    try {
        const achievements = await gamificationService.getUserAchievements(req.user.id);
        res.status(200).json(achievements);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching achievements' });
    }
};

export default {
    getAchievements,
};
