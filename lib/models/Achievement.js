import mongoose from 'mongoose';

const AchievementSchema = new mongoose.Schema({
    title: { type: String, required: true },
    date: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, enum: ['Award', 'Competition', 'Recognition', 'Milestone'], default: 'Recognition' },
    squad: { type: String, default: 'Both' },
}, { timestamps: true });

export const Achievement = mongoose.models.Achievement || mongoose.model('Achievement', AchievementSchema);
