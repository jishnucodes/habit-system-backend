import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const createRoutine = async (userId, data) => {
    return await prisma.routine.create({
        data: {
            userId,
            name: data.name,
            description: data.description,
        },
    });
};

const getRoutinesByUser = async (userId) => {
    return await prisma.routine.findMany({
        where: { userId },
        include: {
            habits: true, // Include habits in the routine
        },
    });
};

const getRoutineById = async (id) => {
    return await prisma.routine.findUnique({
        where: { id },
        include: {
            habits: true,
        },
    });
};

const addHabitToRoutine = async (routineId, habitId) => {
    return await prisma.habit.update({
        where: { id: habitId },
        data: { routineId },
    });
};

const deleteRoutine = async (id) => {
    return await prisma.routine.delete({
        where: { id },
    });
};

export default {
    createRoutine,
    getRoutinesByUser,
    getRoutineById,
    addHabitToRoutine,
    deleteRoutine,
};
