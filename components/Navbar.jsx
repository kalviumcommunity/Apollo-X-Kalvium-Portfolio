"use client";

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white shadow-lg border-b-2 border-green-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <div className="shrink-0 flex items-center">
                            <Link href="/" className="text-xl font-bold text-green-600 hover:text-green-700 transition-colors">
                                Apollo x Kalvium
                            </Link>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/" className="text-gray-900 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                            Home
                        </Link>
                        <Link href="/we" className="text-gray-900 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                            We
                        </Link>
                        <Link href="/achievements" className="text-gray-900 hover:text-yellow-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                            Achievements
                        </Link>
                        <Link href="/events" className="text-gray-900 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                            Events
                        </Link>
                        <Link href="/projects" className="text-gray-900 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                            Projects
                        </Link>
                        <Link href="/gallery" className="text-gray-900 hover:text-amber-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                            Gallery
                        </Link>
                        <Link href="/us" className="text-gray-900 hover:text-amber-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                            About Us
                        </Link>
                        <Link href="/request-change" className="text-gray-700 hover:text-green-600 px-3 py-2 rounded-md text-sm font-medium transition-colors">
                            Request Change
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500"
                        >
                            <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
                        <Link href="/" className="text-gray-900 hover:text-green-600 block px-3 py-2 rounded-md text-base font-medium">
                            Home
                        </Link>
                        <Link href="/we" className="text-gray-900 hover:text-green-600 block px-3 py-2 rounded-md text-base font-medium">
                            We
                        </Link>
                        <Link href="/achievements" className="text-gray-900 hover:text-yellow-600 block px-3 py-2 rounded-md text-base font-medium">
                            Achievements
                        </Link>
                        <Link href="/events" className="text-gray-900 hover:text-red-600 block px-3 py-2 rounded-md text-base font-medium">
                            Events
                        </Link>
                        <Link href="/projects" className="text-gray-900 hover:text-green-600 block px-3 py-2 rounded-md text-base font-medium">
                            Projects
                        </Link>
                        <Link href="/gallery" className="text-gray-900 hover:text-amber-600 block px-3 py-2 rounded-md text-base font-medium">
                            Gallery
                        </Link>
                        <Link href="/us" className="text-gray-900 hover:text-amber-600 block px-3 py-2 rounded-md text-base font-medium">
                            About Us
                        </Link>
                        <Link href="/request-change" className="text-gray-700 hover:text-green-600 block px-3 py-2 rounded-md text-base font-medium">
                            Request Change
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}