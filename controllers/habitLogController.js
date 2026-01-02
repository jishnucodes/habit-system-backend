import habitLogService from '../services/habitLogService.js';
import habitService from '../services/habitService.js';
import gamificationService from '../services/gamificationService.js';

const createLog = async (req, res) => {
    const { habitId } = req.params;

    // Verify ownership
    const habit = await habitService.getHabitById(habitId);
    if (!habit) return res.status(404).json({ message: 'Habit not found' });
    if (habit.userId !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    try {
        const log = await habitLogService.createLog(habitId, req.body);

        // --- Streak Logic ---
        const today = new Date();
        const lastLogDate = habit.lastLogDate ? new Date(habit.lastLogDate) : null;

        let currentStreak = habit.currentStreak || 0;
        let longestStreak = habit.longestStreak || 0;
        let streakProtectCount = habit.streakProtectCount || 0;
        let freezeUsed = false;

        if (!lastLogDate) {
            // First ever log
            currentStreak = 1;
        } else {
            // Calculate difference in days (ignoring time)
            const d1 = new Date(today); d1.setHours(0, 0, 0, 0);
            const d2 = new Date(lastLogDate); d2.setHours(0, 0, 0, 0);
            const diffDays = Math.round((d1.getTime() - d2.getTime()) / (1000 * 60 * 60 * 24));

            if (diffDays === 1) {
                // Consecutive day
                currentStreak += 1;
            } else if (diffDays > 1) {
                // Missed one or more days
                if (streakProtectCount > 0) {
                    // Use Freeze
                    streakProtectCount -= 1;
                    freezeUsed = true;
                    // Streak maintained (or could increment if we consider check-in "saving" it? 
                    // Usually freeze just prevents reset. But since we ARE checking in now, we set it to:
                    // currentStreak (saved) + 1 (today). 
                    // Wait, usually freeze means "The day missed is forgiven".
                    // If I missed yesterday, and I check in today with freeze, my streak continues.
                    // So yes, currentStreak += 1.
                    currentStreak += 1;
                } else {
                    // Reset
                    currentStreak = 1;
                }
            }
            // If diffDays === 0, same day check-in, ignore streak update
        }

        if (currentStreak > longestStreak) {
            longestStreak = currentStreak;
        }

        // Update Habit
        await habitService.updateHabitStreak(habitId, {
            currentStreak,
            longestStreak,
            streakProtectCount,
            lastLogDate: today,
        });

        // --- Gamification ---
        // 10 XP base + Bonus for milestones
        let xpEarned = 10;
        if (currentStreak % 7 === 0) xpEarned += 50; // Weekly bonus

        const updatedUser = await gamificationService.awardXP(req.user.id, xpEarned);

        res.status(201).json({
            log,
            streak: {
                current: currentStreak,
                longest: longestStreak,
                freezeUsed,
                protectedLeft: streakProtectCount
            },
            gamification: {
                xpGained: xpEarned,
                currentLevel: updatedUser.level,
                currentXP: updatedUser.xp
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error creating log' });
    }
};

const getLogs = async (req, res) => {
    const { habitId } = req.params;

    const habit = await habitService.getHabitById(habitId);
    if (!habit) return res.status(404).json({ message: 'Habit not found' });
    if (habit.userId !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    try {
        const logs = await habitLogService.getLogsByHabit(habitId);
        res.status(200).json(logs);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching logs' });
    }
};

export {
    createLog,
    getLogs
};
