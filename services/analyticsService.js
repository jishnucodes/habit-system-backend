import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const getUserStats = async (userId) => {
    const habits = await prisma.habit.findMany({
        where: { userId },
        include: {
            logs: {
                orderBy: { date: 'desc' },
                take: 365, // Last year of logs
            }
        }
    });

    let totalLogs = 0;
    let totalHabits = habits.length;
    let heatmapData = {}; // Format: "YYYY-MM-DD": count

    habits.forEach(habit => {
        habit.logs.forEach(log => {
            totalLogs++;
            const dateStr = log.date.toISOString().split('T')[0];
            if (heatmapData[dateStr]) {
                heatmapData[dateStr]++;
            } else {
                heatmapData[dateStr] = 1;
            }
        });
    });

    // Convert heatmap object to array
    const heatmapArray = Object.keys(heatmapData).map(date => ({
        date,
        count: heatmapData[date]
    }));

    return {
        totalHabits,
        totalLogs,
        heatmap: heatmapArray,
        // TODO: Calculate longest streak across all habits?
    };
};

export default {
    getUserStats,
};
