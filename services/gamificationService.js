import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const calculateLevel = (xp) => {
    // Simple formula: Level = floor(xp / 100) + 1
    return Math.floor(xp / 100) + 1;
};

const awardXP = async (userId, amount) => {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) return null;

    const newXP = user.xp + amount;
    const newLevel = calculateLevel(newXP);

    return await prisma.user.update({
        where: { id: userId },
        data: {
            xp: newXP,
            level: newLevel,
        },
    });
};

const ACHIEVEMENTS = [
    { id: 'newbie', name: 'Newbie', description: 'Reach Level 2', icon: 'Egg', condition: (user, stats) => user.level >= 2 },
    { id: 'dedicated', name: 'Dedicated', description: 'Complete 10 check-ins', icon: 'Pencil', condition: (user, stats) => stats.totalLogs >= 10 },
    { id: 'on_fire', name: 'On Fire', description: 'Achieve a 7-day streak', icon: 'Flame', condition: (user, stats) => stats.longestStreak >= 7 },
    { id: 'zen_master', name: 'Zen Master', description: 'Achieve a 30-day streak', icon: 'Zap', condition: (user, stats) => stats.longestStreak >= 30 },
];

const getUserAchievements = async (userId) => {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
            habits: {
                include: { logs: true }
            }
        }
    });

    if (!user) return [];

    // Calculate aggregate stats
    let totalLogs = 0;
    let longestStreak = 0;

    user.habits.forEach(habit => {
        totalLogs += habit.logs.length;
        if (habit.longestStreak > longestStreak) {
            longestStreak = habit.longestStreak;
        }
    });

    const stats = { totalLogs, longestStreak };

    // Check each achievement
    return ACHIEVEMENTS.map(achievement => ({
        id: achievement.id,
        name: achievement.name,
        description: achievement.description,
        icon: achievement.icon,
        unlocked: achievement.condition(user, stats),
    }));
};

export default {
    awardXP,
    getUserAchievements,
};
