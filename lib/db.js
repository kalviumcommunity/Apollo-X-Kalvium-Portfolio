// MongoDB database setup with Mongoose
import mongoose from 'mongoose';

// Import models from separate files
import { Member } from './models/Member.js';
import { Project } from './models/Project.js';
import { Event } from './models/Event.js';
import { Achievement } from './models/Achievement.js';
import { Gallery } from './models/Gallery.js';
import { ChangeRequest } from './models/ChangeRequest.js';

// Export models for use in other files
export { Member, Project, Event, Achievement, Gallery, ChangeRequest };

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/apollo_portfolio';

let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}

export async function connectDB() {
    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
        };

        cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
            return mongoose;
        });
    }

    try {
        cached.conn = await cached.promise;
    } catch (e) {
        cached.promise = null;
        throw e;
    }

    return cached.conn;
}

// Admin credentials from environment variables (for demo - in production use proper auth with bcrypt)
export const adminCredentials = {
    username: process.env.ADMIN_USERNAME,
    password: process.env.ADMIN_PASSWORD, // In production, hash this!
};