// Project operations
import { connectDB } from '../db.js';
import { Project } from '../models/Project.js';

// Get all projects with optional filters
export async function getProjects(filters = {}) {
    await connectDB();
    
    const query = {};
    Object.keys(filters).forEach(key => {
        if (filters[key] !== undefined && filters[key] !== '') {
            query[key] = { $regex: filters[key], $options: 'i' };
        }
    });
    
    const projects = await Project.find(query).sort({ createdAt: -1 });
    return projects;
}

// Get a single project by ID
export async function getProject(id) {
    await connectDB();
    const project = await Project.findById(id);
    return project;
}

// Create a new project
export async function createProject(projectData) {
    await connectDB();
    const newProject = await Project.create(projectData);
    return newProject;
}

// Update a project
export async function updateProject(id, updates) {
    await connectDB();
    const updatedProject = await Project.findByIdAndUpdate(id, updates, { new: true });
    return updatedProject;
}

// Delete a project
export async function deleteProject(id) {
    await connectDB();
    const result = await Project.findByIdAndDelete(id);
    return !!result;
}
