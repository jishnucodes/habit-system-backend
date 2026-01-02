import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const createUser = async (email, password, name) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    return await prisma.user.create({
        data: {
            email,
            password: hashedPassword,
            name,
        },
    });
};

const findUserByEmail = async (email) => {
    return await prisma.user.findUnique({
        where: { email },
    });
};

const findUserById = async (id) => {
    return await prisma.user.findUnique({
        where: { id },
    });
};

export default {
    createUser,
    findUserByEmail,
    findUserById,
};
