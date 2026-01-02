import userService from '../services/userService.js';
import { generateToken } from '../middlewares/authMiddleware.js';
import bcrypt from 'bcryptjs';

const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Please add all fields' });
    }

    // Check if user exists
    const userExists = await userService.findUserByEmail(email);

    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    try {
        const user = await userService.createUser(email, password, name);
        res.status(201).json({
            id: user.id,
            name: user.name,
            email: user.email,
            token: generateToken(user.id),
            gamification: {
                level: user.level,
                xp: user.xp
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Invalid user data' });
    }
};

const loginUser = async (req, res) => {
    const { email, password } = req.body;

    // Check for user email
    const user = await userService.findUserByEmail(email);

    if (user && (await bcrypt.compare(password, user.password))) {
        res.json({
            id: user.id,
            name: user.name,
            email: user.email,
            token: generateToken(user.id),
            gamification: {
                level: user.level,
                xp: user.xp
            }
        });
    } else {
        res.status(400).json({ message: 'Invalid credentials' });
    }
};

const getMe = async (req, res) => {
    const user = await userService.findUserById(req.user.id);

    if (user) {
        res.status(200).json({
            id: user.id,
            name: user.name,
            email: user.email,
            gamification: {
                level: user.level,
                xp: user.xp
            }
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};

export {
    registerUser,
    loginUser,
    getMe,
};
