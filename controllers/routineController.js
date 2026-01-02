import routineService from '../services/routineService.js';
import habitService from '../services/habitService.js';

const getRoutines = async (req, res) => {
    try {
        const routines = await routineService.getRoutinesByUser(req.user.id);
        res.status(200).json(routines);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching routines' });
    }
};

const createRoutine = async (req, res) => {
    if (!req.body.name) {
        return res.status(400).json({ message: 'Routine name is required' });
    }

    try {
        const routine = await routineService.createRoutine(req.user.id, req.body);
        res.status(201).json(routine);
    } catch (error) {
        res.status(500).json({ message: 'Error creating routine' });
    }
};

const addHabitToRoutine = async (req, res) => {
    const { id } = req.params; // Routine ID
    const { habitId } = req.body;

    const routine = await routineService.getRoutineById(id);
    if (!routine || routine.userId !== req.user.id) {
        return res.status(404).json({ message: 'Routine not found' });
    }

    const habit = await habitService.getHabitById(habitId);
    if (!habit || habit.userId !== req.user.id) {
        return res.status(404).json({ message: 'Habit not found' });
    }

    try {
        const updatedHabit = await routineService.addHabitToRoutine(id, habitId);
        res.status(200).json(updatedHabit);
    } catch (error) {
        res.status(500).json({ message: 'Error adding habit to routine' });
    }
};

export {
    getRoutines,
    createRoutine,
    addHabitToRoutine,
};
