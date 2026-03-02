export default function Gallery() {
    return (
        <div className="min-h-screen bg-white">
            <div className="container mx-auto px-4 py-16">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                        Our <span className="text-green-600">Gallery</span>
                    </h1>
                    <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                        Capturing moments of innovation, collaboration, and success. Explore our visual journey through events, projects, and memorable experiences.
                    </p>
                </div>

                {/* Gallery Categories */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    <button className="px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-all transform hover:scale-105">
                        All Photos
                    </button>
                    <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-all transform hover:scale-105">
                        Events
                    </button>
                    <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-all transform hover:scale-105">
                        Projects
                    </button>
                    <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-all transform hover:scale-105">
                        Team
                    </button>
                    <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-full hover:bg-gray-300 transition-all transform hover:scale-105">
                        Achievements
                    </button>
                </div>

                {/* Photo Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
                    {/* Gallery Item 1 */}
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-green-500">
                        <div className="h-64 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                            <span className="text-6xl">🚀</span>
                        </div>
                        <div className="p-4">
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                [Event/Project Name 1]
                            </h3>
                            <p className="text-gray-600 text-sm mb-2">
                                [Brief description of the photo/moment]
                            </p>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-green-600 font-medium">[Date]</span>
                                <span className="text-sm text-gray-500">[Category]</span>
                            </div>
                        </div>
                    </div>

                    {/* Gallery Item 2 */}
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-red-500">
                        <div className="h-64 bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center">
                            <span className="text-6xl">🎯</span>
                        </div>
                        <div className="p-4">
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                [Event/Project Name 2]
                            </h3>
                            <p className="text-gray-600 text-sm mb-2">
                                [Brief description of the photo/moment]
                            </p>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-red-600 font-medium">[Date]</span>
                                <span className="text-sm text-gray-500">[Category]</span>
                            </div>
                        </div>
                    </div>

                    {/* Gallery Item 3 */}
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-yellow-500">
                        <div className="h-64 bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
                            <span className="text-6xl">🏆</span>
                        </div>
                        <div className="p-4">
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                [Event/Project Name 3]
                            </h3>
                            <p className="text-gray-600 text-sm mb-2">
                                [Brief description of the photo/moment]
                            </p>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-yellow-600 font-medium">[Date]</span>
                                <span className="text-sm text-gray-500">[Category]</span>
                            </div>
                        </div>
                    </div>

                    {/* Gallery Item 4 */}
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-amber-500">
                        <div className="h-64 bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                            <span className="text-6xl">✨</span>
                        </div>
                        <div className="p-4">
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                [Event/Project Name 4]
                            </h3>
                            <p className="text-gray-600 text-sm mb-2">
                                [Brief description of the photo/moment]
                            </p>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-amber-600 font-medium">[Date]</span>
                                <span className="text-sm text-gray-500">[Category]</span>
                            </div>
                        </div>
                    </div>

                    {/* Gallery Item 5 */}
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-green-500">
                        <div className="h-64 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                            <span className="text-6xl">🎨</span>
                        </div>
                        <div className="p-4">
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                [Event/Project Name 5]
                            </h3>
                            <p className="text-gray-600 text-sm mb-2">
                                [Brief description of the photo/moment]
                            </p>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-green-600 font-medium">[Date]</span>
                                <span className="text-sm text-gray-500">[Category]</span>
                            </div>
                        </div>
                    </div>

                    {/* Gallery Item 6 */}
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-red-500">
                        <div className="h-64 bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center">
                            <span className="text-6xl">🤝</span>
                        </div>
                        <div className="p-4">
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                [Event/Project Name 6]
                            </h3>
                            <p className="text-gray-600 text-sm mb-2">
                                [Brief description of the photo/moment]
                            </p>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-red-600 font-medium">[Date]</span>
                                <span className="text-sm text-gray-500">[Category]</span>
                            </div>
                        </div>
                    </div>

                    {/* Gallery Item 7 */}
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-yellow-500">
                        <div className="h-64 bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
                            <span className="text-6xl">📚</span>
                        </div>
                        <div className="p-4">
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                [Event/Project Name 7]
                            </h3>
                            <p className="text-gray-600 text-sm mb-2">
                                [Brief description of the photo/moment]
                            </p>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-yellow-600 font-medium">[Date]</span>
                                <span className="text-sm text-gray-500">[Category]</span>
                            </div>
                        </div>
                    </div>

                    {/* Gallery Item 8 */}
                    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-amber-500">
                        <div className="h-64 bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                            <span className="text-6xl">🌟</span>
                        </div>
                        <div className="p-4">
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                [Event/Project Name 8]
                            </h3>
                            <p className="text-gray-600 text-sm mb-2">
                                [Brief description of the photo/moment]
                            </p>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-amber-600 font-medium">[Date]</span>
                                <span className="text-sm text-gray-500">[Category]</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Load More Section */}
                <div className="text-center">
                    <button className="px-8 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all transform hover:scale-105">
                        Load More Photos
                    </button>
                </div>

                {/* Contributors Note */}
                <div className="mt-16 p-6 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
                    <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                        📸 For Contributors
                    </h3>
                    <p className="text-yellow-700">
                        This gallery page is ready for your photos! Add real images from events, workshops, project showcases, 
                        and team moments. Consider implementing image lightbox functionality, search filters, and dynamic loading 
                        from a content management system or image hosting service.
                    </p>
                </div>
            </div>
        </div>
    );
}