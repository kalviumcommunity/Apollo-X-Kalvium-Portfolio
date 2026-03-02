import Link from "next/link";

export default function Achievements() {
    return (
        <div className="min-h-screen bg-white">
            <div className="container mx-auto px-4 py-16">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                        Our <span className="text-yellow-600">Achievements</span>
                    </h1>
                    <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                        Celebrating milestones, recognitions, and accomplishments that mark our journey of excellence and innovation.
                    </p>
                </div>

                {/* Achievements Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {/* Achievement Card 1 */}
                    <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all transform hover:scale-105 border-l-4 border-yellow-500">
                        <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-6">
                            <span className="text-2xl">🏆</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4">
                            [Achievement Title 1]
                        </h3>
                        <p className="text-gray-600 mb-4">
                            [Description of the achievement - Contributors should add details about what was accomplished, when it happened, and its significance to the organization.]
                        </p>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-yellow-600 font-medium">[Date/Year]</span>
                            <span className="text-sm text-gray-500">[Category/Type]</span>
                        </div>
                    </div>

                    {/* Achievement Card 2 */}
                    <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all transform hover:scale-105 border-l-4 border-green-500">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                            <span className="text-2xl">🎯</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4">
                            [Achievement Title 2]
                        </h3>
                        <p className="text-gray-600 mb-4">
                            [Description of the achievement - Contributors should add details about what was accomplished, when it happened, and its significance to the organization.]
                        </p>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-green-600 font-medium">[Date/Year]</span>
                            <span className="text-sm text-gray-500">[Category/Type]</span>
                        </div>
                    </div>

                    {/* Achievement Card 3 */}
                    <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all transform hover:scale-105 border-l-4 border-red-500">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
                            <span className="text-2xl">⭐</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4">
                            [Achievement Title 3]
                        </h3>
                        <p className="text-gray-600 mb-4">
                            [Description of the achievement - Contributors should add details about what was accomplished, when it happened, and its significance to the organization.]
                        </p>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-red-600 font-medium">[Date/Year]</span>
                            <span className="text-sm text-gray-500">[Category/Type]</span>
                        </div>
                    </div>
                </div>

                {/* Statistics Section */}
                <div className="bg-white rounded-xl shadow-lg p-8 mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                        Achievement Statistics
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-3xl font-bold text-yellow-600 mb-2">[#]</div>
                            <div className="text-gray-600">Awards Won</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-green-600 mb-2">[#]</div>
                            <div className="text-gray-600">Recognition Received</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-red-600 mb-2">[#]</div>
                            <div className="text-gray-600">Milestones Achieved</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-amber-600 mb-2">[#]</div>
                            <div className="text-gray-600">Years of Excellence</div>
                        </div>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                        Want to Contribute to Our Success?
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
                        Join us in creating more achievements and milestones. Your contributions can help us reach even greater heights!
                    </p>
                    <a
                        href="/us"
                        className="inline-block px-8 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
                    >
                        Join Our Team
                    </a>
                </div>

                {/* Call to Action */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-6">
                        Want to Contribute to Our Success?
                    </h2>
                    <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                        Join us in creating more achievements and milestones. Your contributions can help us reach even greater heights!
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/we"
                            className="px-8 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all transform hover:scale-105"
                        >
                            Meet Our Squads
                        </Link>
                        <Link
                            href="/gallery"
                            className="px-8 py-3 border-2 border-yellow-600 text-yellow-600 rounded-lg font-semibold hover:bg-yellow-50 transition-all transform hover:scale-105"
                        >
                            View Achievement Photos
                        </Link>
                    </div>
                </div>

                {/* Contributors Note */}
                <div className="mt-16 p-6 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 rounded-r-lg">
                    <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                        📝 For Contributors
                    </h3>
                    <p className="text-yellow-700 dark:text-yellow-300">
                        This achievements page is ready for content! Replace the placeholder content with actual achievements, awards,
                        milestones, and recognition that Apollo x Kalvium has received. Add images, update statistics,
                        and customize the design to reflect your organization&apos;s unique accomplishments.
                    </p>
                </div>
            </div>
        </div>
    );
}