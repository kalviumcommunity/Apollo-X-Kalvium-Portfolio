import { NextResponse } from 'next/server';
import { adminCredentials } from '@/lib/db';

export async function POST(request) {
    try {
        const { username, password } = await request.json();
        
        // Simple authentication (use proper authentication in production!)
        if (username === adminCredentials.username && password === adminCredentials.password) {
            // Create a simple session token (use JWT in production)
            const token = 'admin_' + Date.now();
            
            const response = NextResponse.json({ 
                success: true, 
                message: 'Login successful',
                token 
            });
            
            // Set httpOnly cookie for security
            response.cookies.set('admin_token', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'strict',
                maxAge: 24 * 60 * 60 // 24 hours
            });
            
            return response;
        } else {
            return NextResponse.json({ 
                success: false, 
                message: 'Invalid credentials' 
            }, { status: 401 });
        }
    } catch (error) {
        return NextResponse.json({ 
            success: false, 
            message: 'Login failed' 
        }, { status: 500 });
    }
}

export async function GET(request) {
    // Check if user is logged in
    const token = request.cookies.get('admin_token')?.value;
    
    if (!token || !token.startsWith('admin_')) {
        return NextResponse.json({ 
            success: false, 
            message: 'Not authenticated' 
        }, { status: 401 });
    }
    
    return NextResponse.json({ 
        success: true, 
        message: 'Authenticated',
        isAdmin: true 
    });
}

export async function DELETE(request) {
    // Logout
    const response = NextResponse.json({ 
        success: true, 
        message: 'Logged out successfully' 
    });
    
    response.cookies.delete('admin_token');
    return response;
}