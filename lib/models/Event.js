import mongoose from 'mongoose';

const EventSchema = new mongoose.Schema({
    title: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    description: { type: String, required: true },
    type: { type: String, enum: ['Workshop', 'Competition', 'Presentation', 'Meetup'], default: 'Workshop' },
    status: { type: String, enum: ['Upcoming', 'Past', 'Ongoing'], default: 'Upcoming' },
}, { timestamps: true });

export const Event = mongoose.models.Event || mongoose.model('Event', EventSchema);
