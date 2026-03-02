'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';

export default function AdminLayout({ children }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const response = await fetch('/api/auth');
            const data = await response.json();
            
            if (data.success && data.isAdmin) {
                setIsAuthenticated(true);
            } else {
                if (pathname !== '/admin/login') {
                    router.push('/admin/login');
                }
            }
        } catch (error) {
            if (pathname !== '/admin/login') {
                router.push('/admin/login');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        try {
            await fetch('/api/auth', { method: 'DELETE' });
            router.push('/admin/login');
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    if (pathname === '/admin/login') {
        return children;
    }

    if (!isAuthenticated) {
        return null;
    }

    const navItems = [
        { name: 'Dashboard', href: '/admin/dashboard', icon: '📊' },
        { name: 'Members', href: '/admin/members', icon: '👥' },
        { name: 'Projects', href: '/admin/projects', icon: '💻' },
        { name: 'Events', href: '/admin/events', icon: '📅' },
        { name: 'Achievements', href: '/admin/achievements', icon: '🏆' },
        { name: 'Gallery', href: '/admin/gallery', icon: '📸' },
        { name: 'Change Requests', href: '/admin/change-requests', icon: '📝' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <div className="w-64 bg-white shadow-lg">
                <div className="p-6 border-b">
                    <h1 className="text-xl font-bold text-gray-900">Admin Panel</h1>
                    <p className="text-sm text-gray-600">Apollo x Kalvium</p>
                </div>
                
                <nav className="mt-6">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`block px-6 py-3 text-sm font-medium transition-colors ${
                                pathname === item.href
                                    ? 'bg-green-50 text-green-700 border-r-2 border-green-700'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                        >
                            <span className="mr-3">{item.icon}</span>
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div className="absolute bottom-0 w-64 p-6 border-t">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="text-sm text-gray-600 hover:text-gray-900">
                            ← View Site
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="text-sm text-red-600 hover:text-red-700 font-medium"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                <header className="bg-white shadow-sm border-b">
                    <div className="px-6 py-4">
                        <h2 className="text-lg font-semibold text-gray-900">
                            {navItems.find(item => item.href === pathname)?.name || 'Admin'}
                        </h2>
                    </div>
                </header>
                
                <main className="flex-1 p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}