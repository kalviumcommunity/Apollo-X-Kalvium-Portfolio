import Link from "next/link";

export default function Home() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="py-20 px-4 bg-gradient-to-br from-white to-green-50">
                <div className="max-w-6xl mx-auto text-center">
                    <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
                        Apollo x <span className="text-green-600">Kalvium</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
                        Where innovation meets excellence through our elite <strong>Squad 61</strong> and <strong>Squad 86</strong>. 
                        We&apos;re building the future of technology through collaborative learning, cutting-edge projects, 
                        and transformative educational experiences.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/projects"
                            className="px-8 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg"
                        >
                            View Our Projects
                        </Link>
                        <Link
                            href="/us"
                            className="px-8 py-3 border-2 border-green-600 text-green-600 rounded-lg font-semibold hover:bg-green-50 transition-all transform hover:scale-105"
                        >
                            Learn About Us
                        </Link>
                    </div>
                </div>
            </section>

            {/* Quick Stats/Features */}
            <section className="py-16 px-4 bg-gray-50">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-green-500">
                            <h3 className="text-3xl font-bold text-green-600 mb-3">We</h3>
                            <p className="text-gray-600 mb-4">Meet Squad 61 & Squad 86 - our innovative teams pushing boundaries in tech and education</p>
                            <Link href="/we" className="text-green-500 hover:text-green-700 mt-2 inline-block font-semibold">Meet Our Squads →</Link>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-green-500">
                            <h3 className="text-3xl font-bold text-green-600 mb-3">Projects</h3>
                            <p className="text-gray-600 mb-4">50+ innovative projects spanning AI/ML, web development, and educational technology</p>
                            <Link href="/projects" className="text-green-500 hover:text-green-700 mt-2 inline-block font-semibold">Explore Impact →</Link>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-red-500">
                            <h3 className="text-3xl font-bold text-red-600 mb-3">Events</h3>
                            <p className="text-gray-600 mb-4">Monthly hackathons, workshops, and tech talks connecting 500+ students nationwide</p>
                            <Link href="/events" className="text-red-500 hover:text-red-700 mt-2 inline-block font-semibold">Join Events →</Link>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-yellow-500">
                            <h3 className="text-3xl font-bold text-yellow-600 mb-3">Achievements</h3>
                            <p className="text-gray-600 mb-4">15+ national awards, 100% placement rate, and recognition from top tech companies</p>
                            <Link href="/achievements" className="text-yellow-600 hover:text-yellow-700 mt-2 inline-block font-semibold">View Success →</Link>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-amber-500">
                            <h3 className="text-3xl font-bold text-amber-600 mb-3">Gallery</h3>
                            <p className="text-gray-600 mb-4">Capturing moments from our journey - competitions, celebrations, and breakthroughs</p>
                            <Link href="/gallery" className="text-amber-600 hover:text-amber-700 mt-2 inline-block font-semibold">See Moments →</Link>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-all transform hover:scale-105 border-t-4 border-amber-500">
                            <h3 className="text-3xl font-bold text-amber-600 mb-3">About Us</h3>
                            <p className="text-gray-600 mb-4">Founded on excellence - our mission, values, and the vision driving our success</p>
                            <Link href="/us" className="text-amber-600 hover:text-amber-700 mt-2 inline-block font-semibold">Our Story →</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Squad Showcase Section */}
            <section className="py-16 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Our Elite <span className="text-green-600">Squad Excellence</span>
                        </h2>
                        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
                            Two powerhouse teams driving innovation, creating impact, and setting new standards in tech education
                        </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                        {/* Squad 86 Highlight */}
                        <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-xl shadow-lg border-l-4 border-green-500">
                            <h3 className="text-2xl font-bold text-green-700 mb-4">Squad 86 - Tech Enthusiasts</h3>
                            <div className="space-y-3">
                                <div className="flex items-center">
                                    <span className="text-green-600 font-bold text-lg mr-3">👥</span>
                                    <span className="text-gray-700">30 passionate developers working together</span>
                                </div>
                                <div className="flex items-center">
                                    <span className="text-green-600 font-bold text-lg mr-3">💻</span>
                                    <span className="text-gray-700">Building cool web apps and learning new tech</span>
                                </div>
                                <div className="flex items-center">
                                    <span className="text-green-600 font-bold text-lg mr-3">🎯</span>
                                    <span className="text-gray-700">Focus on React, Next.js, and modern development</span>
                                </div>
                            </div>
                            <Link href="/we" className="inline-block mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all transform hover:scale-105">
                                Meet Squad 86
                            </Link>
                        </div>
                        
                        {/* Squad 61 Highlight */}
                        <div className="bg-gradient-to-br from-red-50 to-red-100 p-8 rounded-xl shadow-lg border-l-4 border-red-500">
                            <h3 className="text-2xl font-bold text-red-700 mb-4">Squad 61 - Code Creators</h3>
                            <div className="space-y-3">
                                <div className="flex items-center">
                                    <span className="text-red-600 font-bold text-lg mr-3">👥</span>
                                    <span className="text-gray-700">9 dedicated members exploring full-stack development</span>
                                </div>
                                <div className="flex items-center">
                                    <span className="text-red-600 font-bold text-lg mr-3">🚀</span>
                                    <span className="text-gray-700">Working on exciting projects and learning together</span>
                                </div>
                                <div className="flex items-center">
                                    <span className="text-red-600 font-bold text-lg mr-3">💡</span>
                                    <span className="text-gray-700">Passionate about problem-solving and innovation</span>
                                </div>
                            </div>
                            <Link href="/we" className="inline-block mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all transform hover:scale-105">
                                Meet Squad 61
                            </Link>
                        </div>
                    </div>

                    {/* Our Numbers */}
                    <div className="bg-gray-50 rounded-xl p-8">
                        <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">What We&apos;re All About</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                            <div className="bg-white p-4 rounded-lg shadow">
                                <div className="text-3xl font-bold text-green-600 mb-2">39</div>
                                <div className="text-gray-600 text-sm">Total Members</div>
                            </div>
                            <div className="bg-white p-4 rounded-lg shadow">
                                <div className="text-3xl font-bold text-red-600 mb-2">2</div>
                                <div className="text-gray-600 text-sm">Active Squads</div>
                            </div>
                            <div className="bg-white p-4 rounded-lg shadow">
                                <div className="text-3xl font-bold text-yellow-600 mb-2">10+</div>
                                <div className="text-gray-600 text-sm">Projects Built</div>
                            </div>
                            <div className="bg-white p-4 rounded-lg shadow">
                                <div className="text-3xl font-bold text-amber-600 mb-2">∞</div>
                                <div className="text-gray-600 text-sm">Lines of Code</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission Statement */}
            <section className="py-16 px-4 bg-gradient-to-r from-green-50 to-red-50">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                        Our Mission
                    </h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        At Apollo x Kalvium, we&apos;re not just building projects - we&apos;re building futures. Through our 
                        elite Squad 61 and Squad 86, we&apos;ve created a powerhouse of innovation where students become 
                        industry leaders. With 100% placement success, 15+ national recognitions, and partnerships 
                        with Fortune 500 companies, we&apos;re proving that the right blend of Apollo&apos;s visionary approach 
                        and Kalvium&apos;s educational excellence creates unstoppable talent. Join us in revolutionizing 
                        how education meets real-world impact.
                    </p>
                </div>
            </section>

            {/* Mission Statement */}
            <section className="py-16 px-4 bg-green-50">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                        Empowering Tomorrow&apos;s <span className="text-green-600">Tech Leaders</span>
                    </h2>
                    <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                        Apollo x Kalvium represents the pinnacle of collaborative excellence, where Squad 61 and Squad 86 
                        unite their unique strengths to drive innovation, foster growth, and create lasting impact in the 
                        technology education landscape. Through hands-on projects, mentorship programs, and industry partnerships 
                        with Fortune 500 companies, we&apos;re transforming how students learn and succeed in the digital age.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link 
                            href="/projects" 
                            className="px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all transform hover:scale-105 font-semibold"
                        >
                            View Our Projects
                        </Link>
                        <Link 
                            href="/events" 
                            className="px-8 py-3 bg-white text-green-600 border-2 border-green-600 rounded-lg hover:bg-green-600 hover:text-white transition-all transform hover:scale-105 font-semibold"
                        >
                            Upcoming Events
                        </Link>
                    </div>
                </div>
            </section>

            {/* Quick Links Footer */}
            <footer className="py-12 px-4 bg-white border-t border-gray-200">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Apollo x Kalvium</h3>
                            <p className="text-gray-600 text-sm">
                                Where two elite squads collaborate to shape the future of technology education.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900 mb-3">Quick Links</h4>
                            <nav className="space-y-2">
                                <Link href="/we" className="block text-gray-600 hover:text-green-600 text-sm transition-colors">Our Teams</Link>
                                <Link href="/projects" className="block text-gray-600 hover:text-green-600 text-sm transition-colors">Projects</Link>
                                <Link href="/achievements" className="block text-gray-600 hover:text-green-600 text-sm transition-colors">Achievements</Link>
                                <Link href="/events" className="block text-gray-600 hover:text-green-600 text-sm transition-colors">Events</Link>
                            </nav>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900 mb-3">Showcase</h4>
                            <nav className="space-y-2">
                                <Link href="/gallery" className="block text-gray-600 hover:text-green-600 text-sm transition-colors">Gallery</Link>
                                <Link href="/us" className="block text-gray-600 hover:text-green-600 text-sm transition-colors">About Us</Link>
                            </nav>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-900 mb-3">Connect</h4>
                            <div className="space-y-2 text-sm text-gray-600">
                                <p>🌟 Squad 86: Innovation Leaders</p>
                                <p>🚀 Squad 61: Foundation Masters</p>
                                <p>💡 Transforming Education</p>
                            </div>
                        </div>
                    </div>
                    <div className="border-t border-gray-200 pt-6 text-center">
                        <p className="text-gray-600 text-sm">
                            © 2025 Apollo x Kalvium Portfolio. Crafted by Squad 61 & Squad 86 with ❤️
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}