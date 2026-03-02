import mongoose from 'mongoose';

const MemberSchema = new mongoose.Schema({
    name: { type: String, required: true },
    role: { type: String, required: true },
    squad: { type: String, required: true },
    image: { type: String, default: '/api/placeholder/150/150' },
    bio: { type: String, default: '' },
}, { timestamps: true });

export const Member = mongoose.models.Member || mongoose.model('Member', MemberSchema);
