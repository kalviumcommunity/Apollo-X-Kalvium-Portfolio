'use client';

import { useState, useEffect } from 'react';
import Link from "next/link";

export default function Events() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState('all');

    useEffect(() => {
        loadEvents();
    }, [statusFilter]);

    const loadEvents = async () => {
        try {
            const url = statusFilter === 'all' ? '/api/events' : `/api/events?status=${statusFilter}`;
            const response = await fetch(url);
            const data = await response.json();
            if (data.success) {
                setEvents(data.data);
            }
        } catch (error) {
            console.error('Failed to load events:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Upcoming': return 'bg-green-100 text-green-800';
            case 'Ongoing': return 'bg-yellow-100 text-yellow-800';
            case 'Past': return 'bg-gray-100 text-gray-800';
            default: return 'bg-blue-100 text-blue-800';
        }
    };

    const getTypeIcon = (type) => {
        switch (type) {
            case 'Workshop': return '🎓';
            case 'Competition': return '🏆';
            case 'Presentation': return '📊';
            case 'Meetup': return '🤝';
            default: return '📅';
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            <div className="container mx-auto px-4 py-16">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                        Our <span className="text-red-600">Events</span>
                    </h1>
                    <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                        Discover workshops, hackathons, community gatherings, and collaborative events that bring together
                        innovators, learners, and tech enthusiasts from around the world.
                    </p>
                </div>

                {/* Event Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    <button 
                        onClick={() => setStatusFilter('all')}
                        className={`px-6 py-2 rounded-full transition-all transform hover:scale-105 ${
                            statusFilter === 'all' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                    >
                        All Events
                    </button>
                    <button 
                        onClick={() => setStatusFilter('Upcoming')}
                        className={`px-6 py-2 rounded-full transition-all transform hover:scale-105 ${
                            statusFilter === 'Upcoming' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                    >
                        Upcoming
                    </button>
                    <button 
                        onClick={() => setStatusFilter('Ongoing')}
                        className={`px-6 py-2 rounded-full transition-all transform hover:scale-105 ${
                            statusFilter === 'Ongoing' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                    >
                        Ongoing
                    </button>
                    <button 
                        onClick={() => setStatusFilter('Past')}
                        className={`px-6 py-2 rounded-full transition-all transform hover:scale-105 ${
                            statusFilter === 'Past' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                    >
                        Past
                    </button>
                </div>

                {/* Events List */}
                <div className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                        {statusFilter === 'all' ? 'All Events' : `${statusFilter} Events`}
                    </h2>
                    {events.length === 0 ? (
                        <div className="text-center text-gray-600 py-12">
                            <p className="text-xl">No events found.</p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {events.map((event) => (
                                <div key={event._id} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 border-l-4 border-red-500">
                                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
                                        <div className="flex-1 mb-4 md:mb-0">
                                            <div className="flex items-center gap-3 mb-3">
                                                <span className="text-3xl">{getTypeIcon(event.type)}</span>
                                                <div>
                                                    <h3 className="text-2xl font-bold text-gray-900">{event.title}</h3>
                                                    <div className="flex items-center gap-4 mt-1">
                                                        <span className="text-red-600 font-semibold">📅 {event.date}</span>
                                                        <span className="text-gray-600">🕐 {event.time}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <p className="text-gray-600 mb-4">{event.description}</p>
                                            <div className="flex flex-wrap gap-2">
                                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(event.status)}`}>
                                                    {event.status}
                                                </span>
                                                <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
                                                    {event.type}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Call to Action */}
                <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-12 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        Stay Updated
                    </h2>
                    <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
                        Don&apos;t miss out on our upcoming events! Follow us to get notifications about workshops, hackathons, and community gatherings.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link href="/request-change" className="px-8 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold transition-all transform hover:scale-105">
                            Suggest an Event
                        </Link>
                        <Link href="/we" className="px-8 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 font-semibold transition-all transform hover:scale-105">
                            Meet the Team
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}