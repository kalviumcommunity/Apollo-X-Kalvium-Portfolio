export default function Us() {
    return (
        <div className="min-h-screen bg-white">
            <div className="container mx-auto px-4 py-16">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                        About <span className="text-amber-600">Us</span>
                    </h1>
                    <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                        Meet the passionate team behind Apollo x Kalvium. We&apos;re innovators, creators, and problem-solvers
                        dedicated to pushing the boundaries of technology and education.
                    </p>
                </div>

                {/* Our Story */}
                <div className="mb-16">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                            Our Story
                        </h2>
                        <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-green-500">
                            <p className="text-lg text-gray-600 leading-relaxed mb-6">
                                Apollo x Kalvium was born from a shared vision of bridging the gap between innovative technology
                                and practical education. Our journey began when passionate educators from Kalvium joined forces
                                with visionary technologists from Apollo to create something extraordinary.
                            </p>
                            <p className="text-lg text-gray-600 leading-relaxed mb-6">
                                [Contributors: Add your organization&apos;s real founding story, milestones, and journey here.
                                Include details about how Apollo and Kalvium came together, what motivated the collaboration,
                                and key moments in your organization&apos;s history.]
                            </p>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                Today, we continue to innovate, educate, and inspire the next generation of technologists
                                through our projects, events, and community initiatives.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Values & Mission */}
                <div className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                        Our Values & Mission
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-green-500">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-2xl">🚀</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Innovation</h3>
                            <p className="text-gray-600">
                                We push boundaries and explore new technologies to create solutions that make a difference.
                            </p>
                        </div>
                        <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-red-500">
                            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-2xl">🎓</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Education</h3>
                            <p className="text-gray-600">
                                We believe in sharing knowledge and empowering others through learning and mentorship.
                            </p>
                        </div>
                        <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-yellow-500">
                            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <span className="text-2xl">🤝</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Collaboration</h3>
                            <p className="text-gray-600">
                                We achieve more together, fostering teamwork and building strong community connections.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Team Section */}
                <div className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                        Meet Our Team
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Team Member 1 */}
                        <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-green-500">
                            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">👨‍💻</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                [Team Member 1]
                            </h3>
                            <p className="text-green-600 font-medium mb-3">
                                [Role/Position]
                            </p>
                            <p className="text-gray-600 text-sm mb-4">
                                [Brief bio or description of the team member&apos;s role and expertise]
                            </p>
                            <div className="flex justify-center space-x-3">
                                <a href="#" className="text-green-600 hover:text-green-800">
                                    🐙 GitHub
                                </a>
                                <a href="#" className="text-green-600 hover:text-green-800">
                                    💼 LinkedIn
                                </a>
                            </div>
                        </div>

                        {/* Team Member 2 */}
                        <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-red-500">
                            <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">👩‍💻</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                [Team Member 2]
                            </h3>
                            <p className="text-red-600 font-medium mb-3">
                                [Role/Position]
                            </p>
                            <p className="text-gray-600 text-sm mb-4">
                                [Brief bio or description of the team member&apos;s role and expertise]
                            </p>
                            <div className="flex justify-center space-x-3">
                                <a href="#" className="text-red-600 hover:text-red-800">
                                    🐙 GitHub
                                </a>
                                <a href="#" className="text-red-600 hover:text-red-800">
                                    💼 LinkedIn
                                </a>
                            </div>
                        </div>

                        {/* Team Member 3 */}
                        <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-yellow-500">
                            <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">👨‍🎨</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                [Team Member 3]
                            </h3>
                            <p className="text-yellow-600 font-medium mb-3">
                                [Role/Position]
                            </p>
                            <p className="text-gray-600 text-sm mb-4">
                                [Brief bio or description of the team member&apos;s role and expertise]
                            </p>
                            <div className="flex justify-center space-x-3">
                                <a href="#" className="text-yellow-600 hover:text-yellow-800">
                                    🐙 GitHub
                                </a>
                                <a href="#" className="text-yellow-600 hover:text-yellow-800">
                                    💼 LinkedIn
                                </a>
                            </div>
                        </div>

                        {/* Team Member 4 */}
                        <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-amber-500">
                            <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">👩‍🔬</span>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">
                                [Team Member 4]
                            </h3>
                            <p className="text-amber-600 font-medium mb-3">
                                [Role/Position]
                            </p>
                            <p className="text-gray-600 text-sm mb-4">
                                [Brief bio or description of the team member&apos;s role and expertise]
                            </p>
                            <div className="flex justify-center space-x-3">
                                <a href="#" className="text-amber-600 hover:text-amber-800">
                                    🐙 GitHub
                                </a>
                                <a href="#" className="text-amber-600 hover:text-amber-800">
                                    💼 LinkedIn
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Partnerships */}
                <div className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
                        Our Partners
                    </h2>
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="text-center">
                                <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                                    <span className="text-3xl">🚀</span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Apollo</h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    [Add description about Apollo&apos;s role in the partnership and their contributions to the collaboration.]
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mx-auto mb-4">
                                    <span className="text-3xl">🎓</span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Kalvium</h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    [Add description about Kalvium&apos;s role in the partnership and their educational expertise and contributions.]
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact & Join Us */}
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                        Join Our Journey
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
                        Interested in collaborating with us? We&apos;re always looking for passionate individuals who share our
                        vision of innovation and education.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="#"
                            className="px-8 py-3 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition-colors"
                        >
                            Contact Us
                        </a>
                        <a
                            href="#"
                            className="px-8 py-3 border-2 border-orange-600 text-orange-600 dark:text-orange-400 rounded-lg font-semibold hover:bg-orange-50 dark:hover:bg-gray-800 transition-colors"
                        >
                            Join Our Community
                        </a>
                    </div>
                </div>

                {/* Contributors Note */}
                <div className="mt-16 p-6 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 rounded-r-lg">
                    <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                        📝 For Contributors
                    </h3>
                    <p className="text-yellow-700 dark:text-yellow-300">
                        This About Us page is ready for your content! Add real team member information, photos,
                        your organization&apos;s actual founding story, partnership details, and contact information.
                        Consider adding a timeline of major milestones, testimonials, or a more detailed company culture section.
                    </p>
                </div>
            </div>
        </div>
    );
}