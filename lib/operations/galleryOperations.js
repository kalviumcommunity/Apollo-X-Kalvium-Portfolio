// Gallery operations
import { connectDB } from '../db.js';
import { Gallery } from '../models/Gallery.js';

// Get all gallery items with optional filters
export async function getGalleryItems(filters = {}) {
    await connectDB();
    
    const query = {};
    Object.keys(filters).forEach(key => {
        if (filters[key] !== undefined && filters[key] !== '') {
            query[key] = { $regex: filters[key], $options: 'i' };
        }
    });
    
    const items = await Gallery.find(query).sort({ createdAt: -1 });
    return items;
}

// Get a single gallery item by ID
export async function getGalleryItem(id) {
    await connectDB();
    const item = await Gallery.findById(id);
    return item;
}

// Create a new gallery item
export async function createGalleryItem(itemData) {
    await connectDB();
    const newItem = await Gallery.create(itemData);
    return newItem;
}

// Update a gallery item
export async function updateGalleryItem(id, updates) {
    await connectDB();
    const updatedItem = await Gallery.findByIdAndUpdate(id, updates, { new: true });
    return updatedItem;
}

// Delete a gallery item
export async function deleteGalleryItem(id) {
    await connectDB();
    const result = await Gallery.findByIdAndDelete(id);
    return !!result;
}
