import mongoose from 'mongoose';

const GallerySchema = new mongoose.Schema({
    title: { type: String, required: true },
    image: { type: String, required: true },
    date: { type: String, required: true },
    category: { type: String, enum: ['Events', 'Workshop', 'Projects', 'Competition'], default: 'Events' },
}, { timestamps: true });

export const Gallery = mongoose.models.Gallery || mongoose.model('Gallery', GallerySchema);
