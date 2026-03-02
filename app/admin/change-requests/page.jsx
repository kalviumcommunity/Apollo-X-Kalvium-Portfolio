'use client';

import { useState, useEffect } from 'react';

export default function AdminChangeRequests() {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState('pending');
    const [typeFilter, setTypeFilter] = useState('all');

    useEffect(() => {
        loadRequests();
    }, [statusFilter, typeFilter]);

    const loadRequests = async () => {
        try {
            let url = '/api/change-requests';
            const params = new URLSearchParams();
            if (statusFilter !== 'all') params.append('status', statusFilter);
            if (typeFilter !== 'all') params.append('type', typeFilter);
            if (params.toString()) url += '?' + params.toString();

            const response = await fetch(url);
            const data = await response.json();
            if (data.success) {
                setRequests(data.data);
            }
        } catch (error) {
            console.error('Failed to load change requests:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (requestId) => {
        if (confirm('Are you sure you want to approve this change request? This will apply the changes immediately.')) {
            try {
                const response = await fetch('/api/change-requests', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ id: requestId, action: 'approve' })
                });

                const data = await response.json();
                if (data.success) {
                    alert('Change request approved and applied successfully!');
                    loadRequests();
                } else {
                    alert('Failed to approve request: ' + data.message);
                }
            } catch (error) {
                console.error('Failed to approve request:', error);
                alert('Failed to approve request');
            }
        }
    };

    const handleReject = async (requestId) => {
        const reason = prompt('Please provide a reason for rejection:');
        if (reason) {
            try {
                const response = await fetch('/api/change-requests', {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ id: requestId, action: 'reject', reason })
                });

                const data = await response.json();
                if (data.success) {
                    alert('Change request rejected successfully!');
                    loadRequests();
                } else {
                    alert('Failed to reject request: ' + data.message);
                }
            } catch (error) {
                console.error('Failed to reject request:', error);
                alert('Failed to reject request');
            }
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-800';
            case 'approved': return 'bg-green-100 text-green-800';
            case 'rejected': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getTypeIcon = (type) => {
        switch (type) {
            case 'member': return '👥';
            case 'project': return '💻';
            case 'event': return '📅';
            case 'achievement': return '🏆';
            case 'gallery': return '📸';
            default: return '📝';
        }
    };

    if (loading) {
        return <div className="flex items-center justify-center h-64"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div></div>;
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-white rounded-lg shadow p-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Change Requests Management</h1>
                <p className="text-gray-600">Review and manage public change requests for content updates</p>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-4">
                <div className="flex space-x-4">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="border border-gray-300 rounded-lg px-3 py-2"
                    >
                        <option value="all">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                    </select>
                    <select
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                        className="border border-gray-300 rounded-lg px-3 py-2"
                    >
                        <option value="all">All Types</option>
                        <option value="member">Members</option>
                        <option value="project">Projects</option>
                        <option value="event">Events</option>
                        <option value="achievement">Achievements</option>
                        <option value="gallery">Gallery</option>
                    </select>
                </div>
            </div>

            {/* Requests List */}
            <div className="space-y-4">
                {requests.length === 0 ? (
                    <div className="bg-white rounded-lg shadow p-8 text-center">
                        <p className="text-gray-500">No change requests found.</p>
                    </div>
                ) : (
                    requests.map((request) => (
                        <div key={request._id} className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center space-x-3">
                                    <span className="text-2xl">{getTypeIcon(request.type)}</span>
                                    <div>
                                        <h3 className="text-lg font-medium text-gray-900">
                                            {request.action.charAt(0).toUpperCase() + request.action.slice(1)} {request.type}
                                        </h3>
                                        <p className="text-sm text-gray-600">
                                            From: {request.requestedBy} • {new Date(request.createdAt || request.requestedAt).toLocaleString()}
                                        </p>
                                    </div>
                                </div>
                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(request.status)}`}>
                                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                                </span>
                            </div>

                            <div className="mb-4">
                                <h4 className="font-medium text-gray-900 mb-2">Request Message:</h4>
                                <p className="text-gray-700 bg-gray-50 p-3 rounded">{request.message}</p>
                            </div>

                            {request.changes && Object.keys(request.changes).length > 0 && (
                                <div className="mb-4">
                                    <h4 className="font-medium text-gray-900 mb-2">Requested Changes:</h4>
                                    <div className="bg-blue-50 p-3 rounded">
                                        {Object.entries(request.changes).map(([key, value]) => (
                                            <div key={key} className="mb-2">
                                                <strong className="text-blue-700">{key}:</strong>
                                                <span className="ml-2 text-blue-600">{String(value)}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {request.status === 'pending' && (
                                <div className="flex space-x-3">
                                    <button
                                        onClick={() => handleApprove(request._id)}
                                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                                    >
                                        ✓ Approve & Apply
                                    </button>
                                    <button
                                        onClick={() => handleReject(request._id)}
                                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                                    >
                                        ✗ Reject
                                    </button>
                                </div>
                            )}

                            {request.status === 'rejected' && request.rejectionReason && (
                                <div className="mt-3 p-3 bg-red-50 rounded">
                                    <p className="text-sm text-red-700">
                                        <strong>Rejection Reason:</strong> {request.rejectionReason}
                                    </p>
                                </div>
                            )}

                            {request.status === 'approved' && request.approvedAt && (
                                <div className="mt-3 p-3 bg-green-50 rounded">
                                    <p className="text-sm text-green-700">
                                        <strong>Approved:</strong> {new Date(request.approvedAt).toLocaleString()}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}