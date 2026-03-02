// Achievement operations
import { connectDB } from '../db.js';
import { Achievement } from '../models/Achievement.js';

// Get all achievements with optional filters
export async function getAchievements(filters = {}) {
    await connectDB();
    
    const query = {};
    Object.keys(filters).forEach(key => {
        if (filters[key] !== undefined && filters[key] !== '') {
            query[key] = { $regex: filters[key], $options: 'i' };
        }
    });
    
    const achievements = await Achievement.find(query).sort({ createdAt: -1 });
    return achievements;
}

// Get a single achievement by ID
export async function getAchievement(id) {
    await connectDB();
    const achievement = await Achievement.findById(id);
    return achievement;
}

// Create a new achievement
export async function createAchievement(achievementData) {
    await connectDB();
    const newAchievement = await Achievement.create(achievementData);
    return newAchievement;
}

// Update an achievement
export async function updateAchievement(id, updates) {
    await connectDB();
    const updatedAchievement = await Achievement.findByIdAndUpdate(id, updates, { new: true });
    return updatedAchievement;
}

// Delete an achievement
export async function deleteAchievement(id) {
    await connectDB();
    const result = await Achievement.findByIdAndDelete(id);
    return !!result;
}
