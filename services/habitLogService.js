import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const createLog = async (habitId, data) => {
    // Check if log exists for this date? (Optional: allow multiple logs per day)
    // Simple version: create a log
    return await prisma.habitLog.create({
        data: {
            habitId,
            ...data, // date, status, mood, etc.
        },
    });
};

const getLogsByHabit = async (habitId) => {
    return await prisma.habitLog.findMany({
        where: { habitId },
        orderBy: { date: 'desc' },
    });
};

// For analytics/dashboard: Get logs for a user (via habits)
const getLogsByUser = async (userId) => {
    return await prisma.habitLog.findMany({
        where: {
            habit: {
                userId: userId
            }
        },
        include: {
            habit: true
        },
        orderBy: { date: 'desc' }
    });
};

export default {
    createLog,
    getLogsByHabit,
    getLogsByUser
};
