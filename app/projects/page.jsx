'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState('all');

    useEffect(() => {
        loadProjects();
    }, [statusFilter]);

    const loadProjects = async () => {
        try {
            const url = statusFilter === 'all' ? '/api/projects' : `/api/projects?status=${statusFilter}`;
            const response = await fetch(url);
            const data = await response.json();
            if (data.success) {
                setProjects(data.data);
            }
        } catch (error) {
            console.error('Failed to load projects:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed': return 'bg-green-100 text-green-800';
            case 'In Progress': return 'bg-yellow-100 text-yellow-800';
            case 'Planning': return 'bg-blue-100 text-blue-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getSquadColor = (squad) => {
        return squad === '86' ? 'border-green-500' : 'border-red-500';
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
            </div>
        );
    }
    return (
        <div className="min-h-screen bg-white">
            <div className="container mx-auto px-4 py-16">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                        Our <span className="text-green-600">Projects</span>
                    </h1>
                    <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                        Explore innovative solutions, creative applications, and impactful projects developed by
                        Apollo x Kalvium. Each project represents our commitment to excellence and innovation.
                    </p>
                </div>

                {/* Project Categories */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    <button 
                        onClick={() => setStatusFilter('all')}
                        className={`px-6 py-2 rounded-full transition-all transform hover:scale-105 ${
                            statusFilter === 'all' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                    >
                        All Projects
                    </button>
                    <button 
                        onClick={() => setStatusFilter('Completed')}
                        className={`px-6 py-2 rounded-full transition-all transform hover:scale-105 ${
                            statusFilter === 'Completed' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                    >
                        Completed
                    </button>
                    <button 
                        onClick={() => setStatusFilter('In Progress')}
                        className={`px-6 py-2 rounded-full transition-all transform hover:scale-105 ${
                            statusFilter === 'In Progress' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                    >
                        In Progress
                    </button>
                    <button 
                        onClick={() => setStatusFilter('Planning')}
                        className={`px-6 py-2 rounded-full transition-all transform hover:scale-105 ${
                            statusFilter === 'Planning' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                    >
                        Planning
                    </button>
                </div>

                {/* Projects Grid */}
                <div className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                        {statusFilter === 'all' ? 'All Projects' : `${statusFilter} Projects`}
                    </h2>
                    {projects.length === 0 ? (
                        <div className="text-center text-gray-600 py-12">
                            <p className="text-xl">No projects found.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {projects.map((project) => (
                                <div key={project._id} className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105 border-t-4 ${getSquadColor(project.squad)}`}>
                                    <div className={`h-48 bg-gradient-to-br ${project.squad === '86' ? 'from-green-400 to-green-600' : 'from-red-400 to-red-600'} flex items-center justify-center`}>
                                        <span className="text-6xl">🚀</span>
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold text-gray-900 mb-3">
                                            {project.title}
                                        </h3>
                                        <p className="text-gray-600 mb-4">
                                            {project.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {project.tech && project.tech.map((tech, index) => (
                                                <span key={index} className={`px-2 py-1 rounded text-sm ${
                                                    index % 3 === 0 ? 'bg-green-100 text-green-800' : 
                                                    index % 3 === 1 ? 'bg-red-100 text-red-800' : 
                                                    'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                                                {project.status}
                                            </span>
                                            <span className="text-sm text-gray-500">Squad {project.squad}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Call to Action */}
                <div className="bg-gradient-to-r from-green-50 to-red-50 rounded-xl p-12 text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        Want to Contribute?
                    </h2>
                    <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
                        Join us in building innovative projects. Whether you&apos;re a beginner or an expert, there&apos;s a place for you in our community.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link href="/request-change" className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold transition-all transform hover:scale-105">
                            Suggest a Project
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