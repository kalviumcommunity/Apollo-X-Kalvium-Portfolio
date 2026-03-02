import { NextResponse } from 'next/server';
import { getGalleryItems, createGalleryItem, updateGalleryItem, deleteGalleryItem } from '@/lib/operations/galleryOperations';

function isAuthenticated(request) {
    const token = request.cookies.get('admin_token')?.value;
    return token && token.startsWith('admin_');
}

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const category = searchParams.get('category');
        
        const filters = {};
        if (category && category !== 'all') filters.category = category;
        
        const gallery = await getGalleryItems(filters);
        return NextResponse.json({ success: true, data: gallery });
    } catch (error) {
        console.error('Error fetching gallery:', error);
        return NextResponse.json({ success: false, message: 'Failed to fetch gallery' }, { status: 500 });
    }
}

export async function POST(request) {
    if (!isAuthenticated(request)) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    
    try {
        const galleryData = await request.json();
        const newGalleryItem = await createGalleryItem(galleryData);
        
        return NextResponse.json({ success: true, data: newGalleryItem });
    } catch (error) {
        console.error('Error creating gallery item:', error);
        return NextResponse.json({ success: false, message: 'Failed to create gallery item' }, { status: 500 });
    }
}

export async function PUT(request) {
    if (!isAuthenticated(request)) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    
    try {
        const { id, ...updateData } = await request.json();
        const updatedGalleryItem = await updateGalleryItem(id, updateData);
        
        if (!updatedGalleryItem) {
            return NextResponse.json({ success: false, message: 'Gallery item not found' }, { status: 404 });
        }
        
        return NextResponse.json({ success: true, data: updatedGalleryItem });
    } catch (error) {
        console.error('Error updating gallery item:', error);
        return NextResponse.json({ success: false, message: 'Failed to update gallery item' }, { status: 500 });
    }
}

export async function DELETE(request) {
    if (!isAuthenticated(request)) {
        return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }
    
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');
        
        const deleted = await deleteGalleryItem(id);
        
        if (!deleted) {
            return NextResponse.json({ success: false, message: 'Gallery item not found' }, { status: 404 });
        }
        
        return NextResponse.json({ success: true, message: 'Gallery item deleted successfully' });
    } catch (error) {
        console.error('Error deleting gallery item:', error);
        return NextResponse.json({ success: false, message: 'Failed to delete gallery item' }, { status: 500 });
    }
}