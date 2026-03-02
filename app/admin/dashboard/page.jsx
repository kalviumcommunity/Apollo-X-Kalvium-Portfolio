'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        members: 0,
        projects: 0,
        events: 0,
        achievements: 0,
        gallery: 0,
        pendingRequests: 0
    });
    const [recentRequests, setRecentRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            // Load stats from all endpoints
            const [membersRes, projectsRes, eventsRes, achievementsRes, galleryRes, requestsRes] = await Promise.all([
                fetch('/api/members'),
                fetch('/api/projects'),
                fetch('/api/events'),
                fetch('/api/achievements'),
                fetch('/api/gallery'),
                fetch('/api/change-requests')
            ]);

            const [members, projects, events, achievements, gallery, requests] = await Promise.all([
                membersRes.json(),
                projectsRes.json(),
                eventsRes.json(),
                achievementsRes.json(),
                galleryRes.json(),
                requestsRes.json()
            ]);

            setStats({
                members: members.data?.length || 0,
                projects: projects.data?.length || 0,
                events: events.data?.length || 0,
                achievements: achievements.data?.length || 0,
                gallery: gallery.data?.length || 0,
                pendingRequests: requests.data?.filter(r => r.status === 'pending').length || 0
            });

            // Get recent pending requests
            setRecentRequests(
                requests.data?.filter(r => r.status === 'pending').slice(0, 5) || []
            );
        } catch (error) {
            console.error('Failed to load dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
            </div>
        );
    }

    const statCards = [
        { title: 'Members', value: stats.members, href: '/admin/members', icon: '👥', color: 'green' },
        { title: 'Projects', value: stats.projects, href: '/admin/projects', icon: '💻', color: 'blue' },
        { title: 'Events', value: stats.events, href: '/admin/events', icon: '📅', color: 'purple' },
        { title: 'Achievements', value: stats.achievements, href: '/admin/achievements', icon: '🏆', color: 'yellow' },
        { title: 'Gallery Items', value: stats.gallery, href: '/admin/gallery', icon: '📸', color: 'pink' },
        { title: 'Pending Requests', value: stats.pendingRequests, href: '/admin/change-requests', icon: '📝', color: 'red' },
    ];

    return (
        <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome to Admin Dashboard</h1>
                <p className="text-gray-600">Manage your Apollo x Kalvium portfolio content and review change requests.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {statCards.map((card) => (
                    <Link
                        key={card.title}
                        href={card.href}
                        className={`bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow border-l-4 ${
                            card.color === 'green' ? 'border-green-500' :
                            card.color === 'blue' ? 'border-blue-500' :
                            card.color === 'purple' ? 'border-purple-500' :
                            card.color === 'yellow' ? 'border-yellow-500' :
                            card.color === 'pink' ? 'border-pink-500' :
                            'border-red-500'
                        }`}
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">{card.title}</p>
                                <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                            </div>
                            <div className="text-3xl">{card.icon}</div>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Recent Change Requests */}
            {recentRequests.length > 0 && (
                <div className="bg-white rounded-lg shadow">
                    <div className="px-6 py-4 border-b">
                        <h3 className="text-lg font-medium text-gray-900">Recent Change Requests</h3>
                    </div>
                    <div className="p-6">
                        <div className="space-y-3">
                            {recentRequests.map((request) => (
                                <div key={request.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-900">
                                            {request.action} {request.type} request
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            From: {request.requestedBy} • {new Date(request.requestedAt).toLocaleDateString()}
                                        </p>
                                        <p className="text-sm text-gray-700 mt-1">{request.message}</p>
                                    </div>
                                    <Link
                                        href={`/admin/change-requests`}
                                        className="ml-4 px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                                    >
                                        Review
                                    </Link>
                                </div>
                            ))}
                        </div>
                        
                        {recentRequests.length >= 5 && (
                            <div className="mt-4 text-center">
                                <Link
                                    href="/admin/change-requests"
                                    className="text-green-600 hover:text-green-700 font-medium"
                                >
                                    View all requests →
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Link
                        href="/admin/members"
                        className="p-4 bg-green-50 rounded-lg text-center hover:bg-green-100 transition-colors"
                    >
                        <div className="text-2xl mb-2">➕</div>
                        <p className="font-medium text-green-700">Add Member</p>
                    </Link>
                    <Link
                        href="/admin/projects"
                        className="p-4 bg-blue-50 rounded-lg text-center hover:bg-blue-100 transition-colors"
                    >
                        <div className="text-2xl mb-2">🚀</div>
                        <p className="font-medium text-blue-700">New Project</p>
                    </Link>
                    <Link
                        href="/admin/events"
                        className="p-4 bg-purple-50 rounded-lg text-center hover:bg-purple-100 transition-colors"
                    >
                        <div className="text-2xl mb-2">📅</div>
                        <p className="font-medium text-purple-700">Create Event</p>
                    </Link>
                    <Link
                        href="/admin/gallery"
                        className="p-4 bg-pink-50 rounded-lg text-center hover:bg-pink-100 transition-colors"
                    >
                        <div className="text-2xl mb-2">📸</div>
                        <p className="font-medium text-pink-700">Upload Photo</p>
                    </Link>
                </div>
            </div>
        </div>
    );
}