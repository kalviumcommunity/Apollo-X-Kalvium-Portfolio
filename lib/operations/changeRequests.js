// Change request operations
import { connectDB } from '../db.js';
import { ChangeRequest } from '../models/ChangeRequest.js';
import { createMember, updateMember, deleteMember } from './memberOperations.js';
import { createProject, updateProject, deleteProject } from './projectOperations.js';
import { createEvent, updateEvent, deleteEvent } from './eventOperations.js';
import { createAchievement, updateAchievement, deleteAchievement } from './achievementOperations.js';
import { createGalleryItem, updateGalleryItem, deleteGalleryItem } from './galleryOperations.js';

// Create a new change request
export async function createChangeRequest(type, action, targetId, requestedBy, changes, message) {
    await connectDB();
    
    const request = await ChangeRequest.create({
        type,
        action,
        targetId: targetId || null,
        requestedBy,
        changes,
        message,
        status: 'pending'
    });
    
    return request;
}

// Get all change requests with optional filters
export async function getChangeRequests(filters = {}) {
    await connectDB();
    
    const query = {};
    Object.keys(filters).forEach(key => {
        if (filters[key] !== undefined && filters[key] !== '') {
            query[key] = { $regex: filters[key], $options: 'i' };
        }
    });
    
    const requests = await ChangeRequest.find(query).sort({ createdAt: -1 });
    return requests;
}

// Approve a change request and apply the changes
export async function approveChangeRequest(requestId) {
    await connectDB();
    
    const request = await ChangeRequest.findById(requestId);
    if (!request || request.status !== 'pending') return null;
    
    // Apply the changes based on request type and action
    let result = null;
    
    try {
        // Route to the correct operation based on type
        switch (request.type) {
            case 'member':
                if (request.action === 'create') result = await createMember(request.changes);
                else if (request.action === 'update') result = await updateMember(request.targetId, request.changes);
                else if (request.action === 'delete') result = await deleteMember(request.targetId);
                break;
            
            case 'project':
                if (request.action === 'create') result = await createProject(request.changes);
                else if (request.action === 'update') result = await updateProject(request.targetId, request.changes);
                else if (request.action === 'delete') result = await deleteProject(request.targetId);
                break;
            
            case 'event':
                if (request.action === 'create') result = await createEvent(request.changes);
                else if (request.action === 'update') result = await updateEvent(request.targetId, request.changes);
                else if (request.action === 'delete') result = await deleteEvent(request.targetId);
                break;
            
            case 'achievement':
                if (request.action === 'create') result = await createAchievement(request.changes);
                else if (request.action === 'update') result = await updateAchievement(request.targetId, request.changes);
                else if (request.action === 'delete') result = await deleteAchievement(request.targetId);
                break;
            
            case 'gallery':
                if (request.action === 'create') result = await createGalleryItem(request.changes);
                else if (request.action === 'update') result = await updateGalleryItem(request.targetId, request.changes);
                else if (request.action === 'delete') result = await deleteGalleryItem(request.targetId);
                break;
        }
        
        // Update request status
        request.status = 'approved';
        request.approvedAt = new Date();
        await request.save();
        
        return result;
    } catch (error) {
        console.error('Error approving change request:', error);
        return null;
    }
}

// Reject a change request with a reason
export async function rejectChangeRequest(requestId, reason) {
    await connectDB();
    
    const request = await ChangeRequest.findById(requestId);
    if (!request || request.status !== 'pending') return null;
    
    request.status = 'rejected';
    request.rejectedAt = new Date();
    request.rejectionReason = reason;
    await request.save();
    
    return request;
}
