import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const createHabit = async (userId, data) => {
    return await prisma.habit.create({
        data: {
            ...data,
            userId,
        },
    });
};

const getHabitsByUser = async (userId) => {
    return await prisma.habit.findMany({
        where: { userId },
    });
};

const getHabitById = async (id) => {
    return await prisma.habit.findUnique({
        where: { id },
    });
};

const updateHabit = async (id, data) => {
    return await prisma.habit.update({
        where: { id },
        data,
    });
};

const deleteHabit = async (id) => {
    return await prisma.habit.delete({
        where: { id },
    });
};

export default {
    createHabit,
    getHabitsByUser,
    getHabitById,
    updateHabit,
    deleteHabit,
};
