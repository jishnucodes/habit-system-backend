import habitService from '../services/habitService.js';

const getHabits = async (req, res) => {
    try {
        const habits = await habitService.getHabitsByUser(req.user.id);
        res.status(200).json(habits);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching habits' });
    }
};

const createHabit = async (req, res) => {
    // basic validation
    if (!req.body.name) {
        return res.status(400).json({ message: 'Habit name is required' });
    }

    try {
        const habit = await habitService.createHabit(req.user.id, req.body);
        res.status(201).json(habit);
    } catch (error) {
        res.status(500).json({ message: 'Error creating habit' });
    }
};

const updateHabit = async (req, res) => {
    const { id } = req.params;
    const habit = await habitService.getHabitById(id);

    if (!habit) {
        return res.status(404).json({ message: 'Habit not found' });
    }

    // Ensure user owns the habit
    if (habit.userId !== req.user.id) {
        return res.status(401).json({ message: 'User not authorized' });
    }

    try {
        const updatedHabit = await habitService.updateHabit(id, req.body);
        res.status(200).json(updatedHabit);
    } catch (error) {
        res.status(500).json({ message: 'Error updating habit' });
    }
};

const deleteHabit = async (req, res) => {
    const { id } = req.params;
    const habit = await habitService.getHabitById(id);

    if (!habit) {
        return res.status(404).json({ message: 'Habit not found' });
    }

    if (habit.userId !== req.user.id) {
        return res.status(401).json({ message: 'User not authorized' });
    }

    try {
        await habitService.deleteHabit(id);
        res.status(200).json({ id: id, message: 'Habit removed' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting habit' });
    }
};

export {
    getHabits,
    createHabit,
    updateHabit,
    deleteHabit,
};
