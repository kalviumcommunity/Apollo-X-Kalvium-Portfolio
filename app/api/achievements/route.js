import { NextResponse } from 'next/server';
import { getAchievements, createAchievement, updateAchievement, deleteAchievement } from '@/lib/operations/achievementOperations';

function isAuthenticated(request) {
    const token = request.cookies.get('admin_token')?.value;
    return token && token.startsWith('admin_');
}

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const squad = searchParams.get('squad');
        const category = searchParams.get('category');
        
        const filters = {};
        if (squad && squad !== 'all') filters.squad = squad;
        if (category && category !== 'all') filters.category = category;
        
        const achievements = await getAchievements(filters);
        return NextResponse.json({ success: true, data: achievements });
    } catch (error) {
        console.error('Error fetching achievements:', error);
        return NextResponse.json({ success: false, message: 'Failed to fetch achievements' }, { status: 500 });
    }
}

export async function POST(request) {
    if (!isAuthenticated(request)) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    
    try {
        const achievementData = await request.json();
        const newAchievement = await createAchievement(achievementData);
        
        return NextResponse.json({ success: true, data: newAchievement });
    } catch (error) {
        console.error('Error creating achievement:', error);
        return NextResponse.json({ success: false, message: 'Failed to create achievement' }, { status: 500 });
    }
}

export async function PUT(request) {
    if (!isAuthenticated(request)) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    
    try {
        const { id, ...updateData } = await request.json();
        const updatedAchievement = await updateAchievement(id, updateData);
        
        if (!updatedAchievement) {
            return NextResponse.json({ success: false, message: 'Achievement not found' }, { status: 404 });
        }
        
        return NextResponse.json({ success: true, data: updatedAchievement });
    } catch (error) {
        console.error('Error updating achievement:', error);
        return NextResponse.json({ success: false, message: 'Failed to update achievement' }, { status: 500 });
    }
}

export async function DELETE(request) {
    if (!isAuthenticated(request)) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');
        
        const deleted = await deleteAchievement(id);
        
        if (!deleted) {
            return NextResponse.json({ success: false, message: 'Achievement not found' }, { status: 404 });
        }
        
        return NextResponse.json({ success: true, message: 'Achievement deleted successfully' });
    } catch (error) {
        console.error('Error deleting achievement:', error);
        return NextResponse.json({ success: false, message: 'Failed to delete achievement' }, { status: 500 });
    }
}