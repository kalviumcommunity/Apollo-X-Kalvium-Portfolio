'use client';

import { useState, useEffect, useCallback } from 'react';

export default function We() {
    const [activeSquad, setActiveSquad] = useState('86');
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadMembers = useCallback(async () => {
        try {
            const response = await fetch(`/api/members?squad=${activeSquad}`);
            const data = await response.json();
            if (data.success) {
                setMembers(data.data);
            }
        } catch (error) {
            console.error('Failed to load members:', error);
        } finally {
            setLoading(false);
        }
    }, [activeSquad]);

    useEffect(() => {
        loadMembers();
    }, [loadMembers]);

    const squadInfo = {
        '86': {
            title: 'Squad 86 - Tech Enthusiasts',
            description: '30 passionate developers working together on innovative projects',
            color: 'green',
            count: 30
        },
        '61': {
            title: 'Squad 61 - Code Creators', 
            description: '9 dedicated members exploring full-stack development',
            color: 'red',
            count: 9
        }
    };

    const currentSquad = squadInfo[activeSquad];

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Meet <span className="text-green-600">Our Teams</span>
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Two dynamic squads united by passion for technology, innovation, and collaborative learning
                    </p>
                </div>

                {/* Squad Toggle */}
                <div className="flex justify-center mb-12">
                    <div className="bg-white rounded-lg shadow-lg p-2">
                        <div className="flex">
                            <button
                                onClick={() => setActiveSquad('86')}
                                className={`px-8 py-3 rounded-lg font-medium transition-all ${
                                    activeSquad === '86'
                                        ? 'bg-green-600 text-white shadow-md transform scale-105'
                                        : 'text-gray-600 hover:text-green-600 hover:bg-green-50'
                                }`}
                            >
                                Squad 86
                            </button>
                            <button
                                onClick={() => setActiveSquad('61')}
                                className={`px-8 py-3 rounded-lg font-medium transition-all ${
                                    activeSquad === '61'
                                        ? 'bg-red-600 text-white shadow-md transform scale-105'
                                        : 'text-gray-600 hover:text-red-600 hover:bg-red-50'
                                }`}
                            >
                                Squad 61
                            </button>
                        </div>
                    </div>
                </div>

                {/* Squad Info */}
                <div className={`bg-gradient-to-r ${
                    currentSquad.color === 'green' 
                        ? 'from-green-500 to-green-600' 
                        : 'from-red-500 to-red-600'
                } text-white rounded-xl p-8 mb-12 text-center`}>
                    <h2 className="text-3xl font-bold mb-4">{currentSquad.title}</h2>
                    <p className="text-lg opacity-90 mb-6">{currentSquad.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                        <div className="bg-white bg-opacity-20 rounded-lg p-6">
                            <div className="text-3xl font-bold mb-2">{currentSquad.count}</div>
                            <div className="text-sm opacity-90">Total Members</div>
                        </div>
                        <div className="bg-white bg-opacity-20 rounded-lg p-6">
                            <div className="text-3xl font-bold mb-2">∞</div>
                            <div className="text-sm opacity-90">Lines of Code</div>
                        </div>
                        <div className="bg-white bg-opacity-20 rounded-lg p-6">
                            <div className="text-3xl font-bold mb-2">24/7</div>
                            <div className="text-sm opacity-90">Learning Mode</div>
                        </div>
                    </div>
                </div>

                {/* Members Grid */}
                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
                    </div>
                ) : (
                    <>
                        <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
                            Meet the {currentSquad.title.split(' - ')[1]}
                        </h3>
                        
                        {members.length === 0 ? (
                            <div className="text-center py-12">
                                <p className="text-gray-500 text-lg">No members found for Squad {activeSquad}</p>
                                <p className="text-gray-400 text-sm mt-2">More member profiles coming soon!</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {members.map((member) => (
                                    <div key={member.id} className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-2 border-t-4 ${
                                        activeSquad === '86' ? 'border-green-500' : 'border-red-500'
                                    }`}>
                                        <div className="p-6 text-center">
                                            <img
                                                src={member.image}
                                                alt={member.name}
                                                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-gray-100"
                                            />
                                            <h4 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h4>
                                            <p className={`text-sm font-medium mb-3 ${
                                                activeSquad === '86' ? 'text-green-600' : 'text-red-600'
                                            }`}>
                                                {member.role}
                                            </p>
                                            <p className="text-gray-600 text-sm leading-relaxed">
                                                {member.bio}
                                            </p>
                                        </div>
                                        
                                        <div className={`px-6 py-3 ${
                                            activeSquad === '86' ? 'bg-green-50' : 'bg-red-50'
                                        } text-center`}>
                                            <span className={`text-xs font-medium ${
                                                activeSquad === '86' ? 'text-green-700' : 'text-red-700'
                                            }`}>
                                                Squad {member.squad} Member
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}

                {/* Call to Action */}
                <div className="mt-16 bg-white rounded-xl shadow-lg p-8 text-center">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Want to Update Your Profile?</h3>
                    <p className="text-gray-600 mb-6">
                        Found incorrect information or want to add something? Submit a change request!
                    </p>
                    <a
                        href="/request-change"
                        className="inline-block px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                    >
                        Request Profile Update
                    </a>
                </div>
            </div>
        </div>
    );
}