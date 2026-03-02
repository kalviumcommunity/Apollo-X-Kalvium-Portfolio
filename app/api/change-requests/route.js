import { NextResponse } from 'next/server';
import { getChangeRequests, createChangeRequest, approveChangeRequest, rejectChangeRequest } from '@/lib/operations/changeRequests';

function isAuthenticated(request) {
    const token = request.cookies.get('admin_token')?.value;
    return token && token.startsWith('admin_');
}

export async function GET(request) {
    // Only admins can view change requests
    if (!isAuthenticated(request)) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    
    try {
        const { searchParams } = new URL(request.url);
        const status = searchParams.get('status');
        const type = searchParams.get('type');
        
        const filters = {};
        if (status && status !== 'all') filters.status = status;
        if (type && type !== 'all') filters.type = type;
        
        const requests = await getChangeRequests(filters);
        return NextResponse.json({ success: true, data: requests });
    } catch (error) {
        console.error('Error fetching change requests:', error);
        return NextResponse.json({ success: false, message: 'Failed to fetch change requests' }, { status: 500 });
    }
}

export async function POST(request) {
    // Public can create change requests
    try {
        const { type, action, targetId, requestedBy, changes, message } = await request.json();
        
        // Validate required fields
        if (!type || !action || !requestedBy || !message) {
            return NextResponse.json({ 
                success: false, 
                message: 'Missing required fields: type, action, requestedBy, message' 
            }, { status: 400 });
        }
        
        const newRequest = await createChangeRequest(type, action, targetId, requestedBy, changes, message);
        
        return NextResponse.json({ 
            success: true, 
            data: newRequest,
            message: 'Change request submitted successfully! Admin will review it shortly.' 
        });
    } catch (error) {
        console.error('Error creating change request:', error);
        return NextResponse.json({ success: false, message: 'Failed to create change request' }, { status: 500 });
    }
}

export async function PUT(request) {
    // Only admins can approve/reject requests
    if (!isAuthenticated(request)) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    
    try {
        const { id, action, reason } = await request.json();
        
        let result;
        if (action === 'approve') {
            result = await approveChangeRequest(id);
            if (!result) {
                return NextResponse.json({ success: false, message: 'Request not found or already processed' }, { status: 404 });
            }
            return NextResponse.json({ 
                success: true, 
                message: 'Change request approved and applied successfully',
                data: result 
            });
        } else if (action === 'reject') {
            result = await rejectChangeRequest(id, reason);
            if (!result) {
                return NextResponse.json({ success: false, message: 'Request not found or already processed' }, { status: 404 });
            }
            return NextResponse.json({ 
                success: true, 
                message: 'Change request rejected successfully',
                data: result 
            });
        } else {
            return NextResponse.json({ success: false, message: 'Invalid action. Use "approve" or "reject"' }, { status: 400 });
        }
    } catch (error) {
        console.error('Error processing change request:', error);
        return NextResponse.json({ success: false, message: 'Failed to process change request' }, { status: 500 });
    }
}