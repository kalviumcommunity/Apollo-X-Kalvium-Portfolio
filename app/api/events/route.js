import { NextResponse } from 'next/server';
import { getEvents, createEvent, updateEvent, deleteEvent } from '@/lib/operations/eventOperations';

function isAuthenticated(request) {
    const token = request.cookies.get('admin_token')?.value;
    return token && token.startsWith('admin_');
}

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const status = searchParams.get('status');
        const type = searchParams.get('type');
        
        const filters = {};
        if (status && status !== 'all') filters.status = status;
        if (type && type !== 'all') filters.type = type;
        
        const events = await getEvents(filters);
        return NextResponse.json({ success: true, data: events });
    } catch (error) {
        console.error('Error fetching events:', error);
        return NextResponse.json({ success: false, message: 'Failed to fetch events' }, { status: 500 });
    }
}

export async function POST(request) {
    if (!isAuthenticated(request)) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    
    try {
        const eventData = await request.json();
        const newEvent = await createEvent(eventData);
        
        return NextResponse.json({ success: true, data: newEvent });
    } catch (error) {
        console.error('Error creating event:', error);
        return NextResponse.json({ success: false, message: 'Failed to create event' }, { status: 500 });
    }
}

export async function PUT(request) {
    if (!isAuthenticated(request)) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    
    try {
        const { id, ...updateData } = await request.json();
        const updatedEvent = await updateEvent(id, updateData);
        
        if (!updatedEvent) {
            return NextResponse.json({ success: false, message: 'Event not found' }, { status: 404 });
        }
        
        return NextResponse.json({ success: true, data: updatedEvent });
    } catch (error) {
        console.error('Error updating event:', error);
        return NextResponse.json({ success: false, message: 'Failed to update event' }, { status: 500 });
    }
}

export async function DELETE(request) {
    if (!isAuthenticated(request)) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');
        
        const deleted = await deleteEvent(id);
        
        if (!deleted) {
            return NextResponse.json({ success: false, message: 'Event not found' }, { status: 404 });
        }
        
        return NextResponse.json({ success: true, message: 'Event deleted successfully' });
    } catch (error) {
        console.error('Error deleting event:', error);
        return NextResponse.json({ success: false, message: 'Failed to delete event' }, { status: 500 });
    }
}