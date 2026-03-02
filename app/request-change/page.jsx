'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function RequestChange() {
    const [formData, setFormData] = useState({
        type: 'member',
        action: 'update',
        targetId: '',
        requestedBy: '',
        message: '',
        changes: {}
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await fetch('/api/change-requests', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (data.success) {
                setSuccess(true);
                setFormData({
                    type: 'member',
                    action: 'update',
                    targetId: '',
                    requestedBy: '',
                    message: '',
                    changes: {}
                });
            } else {
                setError(data.message || 'Failed to submit request');
            }
        } catch (err) {
            setError('Failed to submit request. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleChangeField = (field, value) => {
        setFormData(prev => ({
            ...prev,
            changes: {
                ...prev.changes,
                [field]: value
            }
        }));
    };

    const removeChangeField = (field) => {
        const newChanges = { ...formData.changes };
        delete newChanges[field];
        setFormData(prev => ({
            ...prev,
            changes: newChanges
        }));
    };

    const addChangeField = () => {
        const field = prompt('Enter field name (e.g., bio, role, description):');
        if (field && field.trim()) {
            handleChangeField(field.trim(), '');
        }
    };

    if (success) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-md w-full space-y-8 text-center">
                    <div className="bg-white rounded-lg shadow p-8">
                        <div className="text-6xl mb-4">✅</div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">Request Submitted!</h2>
                        <p className="text-gray-600 mb-6">
                            Your change request has been submitted successfully. An admin will review it shortly and you&apos;ll be notified of any updates.
                        </p>
                        <div className="space-y-3">
                            <button
                                onClick={() => setSuccess(false)}
                                className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                            >
                                Submit Another Request
                            </button>
                            <Link
                                href="/"
                                className="block w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                            >
                                Back to Portfolio
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-lg shadow p-8">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Request a Change</h1>
                        <p className="text-gray-600">
                            Found incorrect information or want to suggest an update? Submit a request and our admin will review it.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Content Type */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                What would you like to change?
                            </label>
                            <select
                                value={formData.type}
                                onChange={(e) => handleChange('type', e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                required
                            >
                                <option value="member">Member Information</option>
                                <option value="project">Project Details</option>
                                <option value="event">Event Information</option>
                                <option value="achievement">Achievement Details</option>
                                <option value="gallery">Gallery Item</option>
                            </select>
                        </div>

                        {/* Action Type */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Action Type
                            </label>
                            <select
                                value={formData.action}
                                onChange={(e) => handleChange('action', e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                required
                            >
                                <option value="update">Update Existing</option>
                                <option value="create">Add New</option>
                                <option value="delete">Remove</option>
                            </select>
                        </div>

                        {/* Target ID (for update/delete) */}
                        {(formData.action === 'update' || formData.action === 'delete') && (
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Item ID (if known) or Description
                                </label>
                                <input
                                    type="text"
                                    value={formData.targetId}
                                    onChange={(e) => handleChange('targetId', e.target.value)}
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                    placeholder="e.g., 'John Doe from Squad 86' or just leave empty"
                                />
                                <p className="text-xs text-gray-500 mt-1">
                                    Help us identify which item you want to change (optional but helpful)
                                </p>
                            </div>
                        )}

                        {/* Your Email */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Your Email Address
                            </label>
                            <input
                                type="email"
                                value={formData.requestedBy}
                                onChange={(e) => handleChange('requestedBy', e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                placeholder="your.email@example.com"
                                required
                            />
                        </div>

                        {/* Message */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Describe Your Request
                            </label>
                            <textarea
                                value={formData.message}
                                onChange={(e) => handleChange('message', e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                rows={4}
                                placeholder="Please describe what you'd like to change and why..."
                                required
                            />
                        </div>

                        {/* Specific Changes (for create/update) */}
                        {(formData.action === 'create' || formData.action === 'update') && (
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label className="block text-sm font-medium text-gray-700">
                                        Specific Fields to Change (Optional)
                                    </label>
                                    <button
                                        type="button"
                                        onClick={addChangeField}
                                        className="text-sm text-green-600 hover:text-green-700"
                                    >
                                        + Add Field
                                    </button>
                                </div>
                                
                                <div className="space-y-3">
                                    {Object.entries(formData.changes).map(([field, value]) => (
                                        <div key={field} className="flex items-center space-x-2">
                                            <input
                                                type="text"
                                                value={field}
                                                disabled
                                                className="w-1/3 border border-gray-300 rounded px-2 py-1 bg-gray-50"
                                            />
                                            <input
                                                type="text"
                                                value={value}
                                                onChange={(e) => handleChangeField(field, e.target.value)}
                                                placeholder="New value..."
                                                className="flex-1 border border-gray-300 rounded px-2 py-1"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => removeChangeField(field)}
                                                className="text-red-600 hover:text-red-700 px-2"
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                </div>
                                
                                <p className="text-xs text-gray-500 mt-2">
                                    Example fields: name, bio, role, description, tech, status, etc.
                                </p>
                            </div>
                        )}

                        {/* Error Display */}
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                                {error}
                            </div>
                        )}

                        {/* Submit Button */}
                        <div className="flex space-x-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Submitting...' : 'Submit Request'}
                            </button>
                            <Link
                                href="/"
                                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                            >
                                Cancel
                            </Link>
                        </div>
                    </form>
                </div>

                <div className="mt-8 bg-blue-50 rounded-lg p-6">
                    <h3 className="font-medium text-blue-900 mb-2">How it works:</h3>
                    <ul className="text-sm text-blue-700 space-y-1">
                        <li>• Submit your change request with details</li>
                        <li>• Admin reviews and verifies the information</li>
                        <li>• If approved, changes are automatically applied</li>
                        <li>• You&apos;ll be notified of the decision</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}