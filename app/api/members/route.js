import { NextResponse } from 'next/server';
import { getMembers, createMember, updateMember, deleteMember } from '@/lib/operations/memberOperations';

// Check authentication middleware
function isAuthenticated(request) {
    const token = request.cookies.get('admin_token')?.value;
    return token && token.startsWith('admin_');
}

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const squad = searchParams.get('squad');
        
        const filters = {};
        if (squad && squad !== 'all') {
            filters.squad = squad;
        }
        
        const members = await getMembers(filters);
        return NextResponse.json({ success: true, data: members });
    } catch (error) {
        console.error('Error fetching members:', error);
        return NextResponse.json({ success: false, message: 'Failed to fetch members' }, { status: 500 });
    }
}

export async function POST(request) {
    if (!isAuthenticated(request)) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    
    try {
        const memberData = await request.json();
        const newMember = await createMember(memberData);
        
        return NextResponse.json({ success: true, data: newMember });
    } catch (error) {
        console.error('Error creating member:', error);
        return NextResponse.json({ success: false, message: 'Failed to create member' }, { status: 500 });
    }
}

export async function PUT(request) {
    if (!isAuthenticated(request)) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    
    try {
        const { id, ...updateData } = await request.json();
        const updatedMember = await updateMember(id, updateData);
        
        if (!updatedMember) {
            return NextResponse.json({ success: false, message: 'Member not found' }, { status: 404 });
        }
        
        return NextResponse.json({ success: true, data: updatedMember });
    } catch (error) {
        console.error('Error updating member:', error);
        return NextResponse.json({ success: false, message: 'Failed to update member' }, { status: 500 });
    }
}

export async function DELETE(request) {
    if (!isAuthenticated(request)) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');
        
        const deleted = await deleteMember(id);
        
        if (!deleted) {
            return NextResponse.json({ success: false, message: 'Member not found' }, { status: 404 });
        }
        
        return NextResponse.json({ success: true, message: 'Member deleted successfully' });
    } catch (error) {
        console.error('Error deleting member:', error);
        return NextResponse.json({ success: false, message: 'Failed to delete member' }, { status: 500 });
    }
}