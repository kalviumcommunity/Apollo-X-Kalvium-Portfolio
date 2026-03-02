// CRUD operations for database collections
import { connectDB } from '../db.js';
import { Member } from '../models/Member.js';
import { Project } from '../models/Project.js';
import { Event } from '../models/Event.js';
import { Achievement } from '../models/Achievement.js';
import { Gallery } from '../models/Gallery.js';
import { ChangeRequest } from '../models/ChangeRequest.js';

// Helper function to get the correct model
export function getModel(collection) {
    const modelMap = {
        members: Member,
        member: Member,
        projects: Project,
        project: Project,
        events: Event,
        event: Event,
        achievements: Achievement,
        achievement: Achievement,
        gallery: Gallery,
        changeRequests: ChangeRequest,
    };
    return modelMap[collection];
}

// Create a new item in a collection
export async function createItem(collection, item) {
    await connectDB();
    const Model = getModel(collection);
    if (!Model) return null;
    
    const newItem = await Model.create(item);
    return newItem;
}

// Update an existing item
export async function updateItem(collection, id, updates) {
    await connectDB();
    const Model = getModel(collection);
    if (!Model) return null;
    
    const updatedItem = await Model.findByIdAndUpdate(id, updates, { new: true });
    return updatedItem;
}

// Delete an item
export async function deleteItem(collection, id) {
    await connectDB();
    const Model = getModel(collection);
    if (!Model) return false;
    
    const result = await Model.findByIdAndDelete(id);
    return !!result;
}

// Get multiple items with optional filters
export async function getItems(collection, filters = {}) {
    await connectDB();
    const Model = getModel(collection);
    if (!Model) return [];
    
    // Build query
    const query = {};
    Object.keys(filters).forEach(key => {
        if (filters[key] !== undefined && filters[key] !== '') {
            // Use regex for text search
            query[key] = { $regex: filters[key], $options: 'i' };
        }
    });
    
    const items = await Model.find(query).sort({ createdAt: -1 });
    return items;
}

// Get a single item by ID
export async function getItem(collection, id) {
    await connectDB();
    const Model = getModel(collection);
    if (!Model) return null;
    
    const item = await Model.findById(id);
    return item;
}
