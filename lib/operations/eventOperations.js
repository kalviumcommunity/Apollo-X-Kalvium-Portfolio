// Event operations
import { connectDB } from '../db.js';
import { Event } from '../models/Event.js';

// Get all events with optional filters
export async function getEvents(filters = {}) {
    await connectDB();
    
    const query = {};
    Object.keys(filters).forEach(key => {
        if (filters[key] !== undefined && filters[key] !== '') {
            query[key] = { $regex: filters[key], $options: 'i' };
        }
    });
    
    const events = await Event.find(query).sort({ createdAt: -1 });
    return events;
}

// Get a single event by ID
export async function getEvent(id) {
    await connectDB();
    const event = await Event.findById(id);
    return event;
}

// Create a new event
export async function createEvent(eventData) {
    await connectDB();
    const newEvent = await Event.create(eventData);
    return newEvent;
}

// Update an event
export async function updateEvent(id, updates) {
    await connectDB();
    const updatedEvent = await Event.findByIdAndUpdate(id, updates, { new: true });
    return updatedEvent;
}

// Delete an event
export async function deleteEvent(id) {
    await connectDB();
    const result = await Event.findByIdAndDelete(id);
    return !!result;
}
