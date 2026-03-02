// Member operations
import { connectDB } from '../db.js';
import { Member } from '../models/Member.js';

// Get all members with optional filters
export async function getMembers(filters = {}) {
    await connectDB();
    
    const query = {};
    Object.keys(filters).forEach(key => {
        if (filters[key] !== undefined && filters[key] !== '') {
            query[key] = { $regex: filters[key], $options: 'i' };
        }
    });
    
    const members = await Member.find(query).sort({ createdAt: -1 });
    return members;
}

// Get a single member by ID
export async function getMember(id) {
    await connectDB();
    const member = await Member.findById(id);
    return member;
}

// Create a new member
export async function createMember(memberData) {
    await connectDB();
    const newMember = await Member.create(memberData);
    return newMember;
}

// Update a member
export async function updateMember(id, updates) {
    await connectDB();
    const updatedMember = await Member.findByIdAndUpdate(id, updates, { new: true });
    return updatedMember;
}

// Delete a member
export async function deleteMember(id) {
    await connectDB();
    const result = await Member.findByIdAndDelete(id);
    return !!result;
}
