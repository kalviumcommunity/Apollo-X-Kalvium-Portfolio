import { NextResponse } from 'next/server';
import { getProjects, createProject, updateProject, deleteProject } from '@/lib/operations/projectOperations';

function isAuthenticated(request) {
    const token = request.cookies.get('admin_token')?.value;
    return token && token.startsWith('admin_');
}

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const squad = searchParams.get('squad');
        const status = searchParams.get('status');
        
        const filters = {};
        if (squad && squad !== 'all') filters.squad = squad;
        if (status && status !== 'all') filters.status = status;
        
        const projects = await getProjects(filters);
        return NextResponse.json({ success: true, data: projects });
    } catch (error) {
        console.error('Error fetching projects:', error);
        return NextResponse.json({ success: false, message: 'Failed to fetch projects' }, { status: 500 });
    }
}

export async function POST(request) {
    if (!isAuthenticated(request)) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    
    try {
        const projectData = await request.json();
        const newProject = await createProject(projectData);
        
        return NextResponse.json({ success: true, data: newProject });
    } catch (error) {
        console.error('Error creating project:', error);
        return NextResponse.json({ success: false, message: 'Failed to create project' }, { status: 500 });
    }
}

export async function PUT(request) {
    if (!isAuthenticated(request)) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    
    try {
        const { id, ...updateData } = await request.json();
        const updatedProject = await updateProject(id, updateData);
        
        if (!updatedProject) {
            return NextResponse.json({ success: false, message: 'Project not found' }, { status: 404 });
        }
        
        return NextResponse.json({ success: true, data: updatedProject });
    } catch (error) {
        console.error('Error updating project:', error);
        return NextResponse.json({ success: false, message: 'Failed to update project' }, { status: 500 });
    }
}

export async function DELETE(request) {
    if (!isAuthenticated(request)) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');
        
        const deleted = await deleteProject(id);
        
        if (!deleted) {
            return NextResponse.json({ success: false, message: 'Project not found' }, { status: 404 });
        }
        
        return NextResponse.json({ success: true, message: 'Project deleted successfully' });
    } catch (error) {
        console.error('Error deleting project:', error);
        return NextResponse.json({ success: false, message: 'Failed to delete project' }, { status: 500 });
    }
}