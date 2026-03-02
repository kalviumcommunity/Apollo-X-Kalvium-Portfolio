// Seed file to populate database with sample data
// Run this file to initialize your MongoDB database with test data
// Usage: node scripts/seed.js

import mongoose from 'mongoose';
import { connectDB } from '../lib/db.js';
import { Member } from '../lib/models/Member.js';
import { Project } from '../lib/models/Project.js';
import { Event } from '../lib/models/Event.js';
import { Achievement } from '../lib/models/Achievement.js';
import { Gallery } from '../lib/models/Gallery.js';

async function seedDatabase() {
    try {
        console.log('🌱 Starting database seeding...');
        
        // Connect to MongoDB
        await connectDB();
        console.log('✅ Connected to MongoDB');

        // Seed Members
        console.log('👥 Seeding members...');
        const members = await Member.insertMany([
            {
                name: 'Alex Johnson',
                role: 'Full Stack Developer',
                squad: '86',
                image: '/api/placeholder/150/150',
                bio: 'Passionate about React and Node.js, building modern web applications.'
            },
            {
                name: 'Sarah Chen',
                role: 'Frontend Developer',
                squad: '86',
                image: '/api/placeholder/150/150',
                bio: 'UI/UX enthusiast and CSS expert, creating beautiful user interfaces.'
            },
            {
                name: 'Mike Rodriguez',
                role: 'Backend Developer',
                squad: '86',
                image: '/api/placeholder/150/150',
                bio: 'Database architect and API designer, optimizing backend systems.'
            },
            {
                name: 'Emma Wilson',
                role: 'Project Lead',
                squad: '61',
                image: '/api/placeholder/150/150',
                bio: 'Leading innovative projects and coordinating team efforts.'
            },
            {
                name: 'David Kim',
                role: 'DevOps Engineer',
                squad: '61',
                image: '/api/placeholder/150/150',
                bio: 'Problem solver and infrastructure optimizer, ensuring smooth deployments.'
            },
            {
                name: 'Priya Sharma',
                role: 'Product Manager',
                squad: '61',
                image: '/api/placeholder/150/150',
                bio: 'Bridging the gap between technical teams and business goals.'
            },
        ]);
        console.log(`✅ Seeded ${members.length} members`);

        // Seed Projects
        console.log('🚀 Seeding projects...');
        const projects = await Project.insertMany([
            {
                title: 'Apollo Portfolio Platform',
                description: 'A comprehensive portfolio management system with admin panel, public change requests, and dynamic content management.',
                tech: ['Next.js', 'React', 'MongoDB', 'Tailwind CSS'],
                status: 'In Progress',
                squad: '86'
            },
            {
                title: 'Event Management System',
                description: 'Real-time event booking and management platform with attendance tracking and notification system.',
                tech: ['Next.js', 'PostgreSQL', 'Socket.io'],
                status: 'Completed',
                squad: '61'
            },
            {
                title: 'Learning Management System',
                description: 'Interactive learning platform for students with course management, quizzes, and progress tracking.',
                tech: ['React', 'Express', 'MySQL', 'Redux'],
                status: 'Completed',
                squad: '86'
            },
            {
                title: 'AI Chatbot Assistant',
                description: 'Intelligent chatbot powered by machine learning for customer support automation.',
                tech: ['Python', 'TensorFlow', 'Flask', 'MongoDB'],
                status: 'Planning',
                squad: '61'
            },
            {
                title: 'E-Commerce Platform',
                description: 'Full-featured online shopping platform with payment gateway integration and inventory management.',
                tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
                status: 'In Progress',
                squad: '86'
            },
            {
                title: 'Mobile Fitness Tracker',
                description: 'Cross-platform mobile app for tracking workouts, nutrition, and health metrics.',
                tech: ['React Native', 'Firebase', 'Node.js'],
                status: 'Completed',
                squad: '61'
            },
        ]);
        console.log(`✅ Seeded ${projects.length} projects`);

        // Seed Events
        console.log('📅 Seeding events...');
        const events = await Event.insertMany([
            {
                title: 'Tech Talk 2026: Web3 Revolution',
                date: '2026-03-15',
                time: '10:00 AM',
                description: 'Explore the latest trends in Web3 technology, blockchain, and decentralized applications. Learn from industry experts.',
                type: 'Workshop',
                status: 'Upcoming'
            },
            {
                title: 'Hackathon Apollo Spring 2026',
                date: '2026-03-22',
                time: '9:00 AM',
                description: '24-hour coding challenge to build innovative solutions. Team up, compete, and win amazing prizes!',
                type: 'Competition',
                status: 'Upcoming'
            },
            {
                title: 'Project Showcase Q1 2026',
                date: '2026-02-28',
                time: '2:00 PM',
                description: 'Showcasing our best projects from the first quarter. See what our talented teams have built.',
                type: 'Presentation',
                status: 'Past'
            },
            {
                title: 'Community Meetup: AI & ML',
                date: '2026-03-08',
                time: '6:00 PM',
                description: 'Networking and knowledge sharing session focused on artificial intelligence and machine learning.',
                type: 'Meetup',
                status: 'Upcoming'
            },
            {
                title: 'React Mastery Workshop',
                date: '2026-02-15',
                time: '11:00 AM',
                description: 'Hands-on workshop covering advanced React patterns, hooks, and performance optimization.',
                type: 'Workshop',
                status: 'Past'
            },
            {
                title: 'Code Review Session',
                date: '2026-03-05',
                time: '3:00 PM',
                description: 'Interactive session where we review community code and share best practices.',
                type: 'Meetup',
                status: 'Ongoing'
            },
        ]);
        console.log(`✅ Seeded ${events.length} events`);

        // Seed Achievements
        console.log('🏆 Seeding achievements...');
        const achievements = await Achievement.insertMany([
            {
                title: 'Best Innovation Award 2025',
                date: '2025-12-15',
                description: 'Awarded for outstanding innovation in tech education and community building initiatives.',
                category: 'Award',
                squad: 'Both'
            },
            {
                title: 'National Hackathon Winners',
                date: '2025-11-20',
                description: 'First place in National Coding Challenge with our AI-powered healthcare solution.',
                category: 'Competition',
                squad: '86'
            },
            {
                title: 'Community Impact Recognition',
                date: '2025-10-10',
                description: 'Recognized for exceptional community service and mentorship programs that helped 500+ students.',
                category: 'Recognition',
                squad: '61'
            },
            {
                title: '1000+ Projects Milestone',
                date: '2025-09-01',
                description: 'Celebrated the milestone of completing over 1000 open-source projects as a community.',
                category: 'Milestone',
                squad: 'Both'
            },
            {
                title: 'Best Web Application Award',
                date: '2025-08-15',
                description: 'Won first place in State Level Web Development Competition for our portfolio platform.',
                category: 'Competition',
                squad: '86'
            },
            {
                title: 'Tech Excellence Recognition',
                date: '2025-07-20',
                description: 'Recognized by Kalvium for technical excellence and innovative problem-solving approaches.',
                category: 'Recognition',
                squad: 'Both'
            },
        ]);
        console.log(`✅ Seeded ${achievements.length} achievements`);

        // Seed Gallery Items
        console.log('📸 Seeding gallery items...');
        const gallery = await Gallery.insertMany([
            {
                title: 'Team Building Event 2026',
                image: '/api/placeholder/300/200',
                date: '2026-01-15',
                category: 'Events'
            },
            {
                title: 'Coding Workshop Session',
                image: '/api/placeholder/300/200',
                date: '2026-01-20',
                category: 'Workshop'
            },
            {
                title: 'Project Demo Day',
                image: '/api/placeholder/300/200',
                date: '2026-02-05',
                category: 'Projects'
            },
            {
                title: 'Hackathon 2026 Finals',
                image: '/api/placeholder/300/200',
                date: '2026-02-12',
                category: 'Competition'
            },
            {
                title: 'Squad 86 Team Photo',
                image: '/api/placeholder/300/200',
                date: '2026-01-10',
                category: 'Events'
            },
            {
                title: 'Project Launch Celebration',
                image: '/api/placeholder/300/200',
                date: '2026-02-20',
                category: 'Projects'
            },
            {
                title: 'Workshop: AI Basics',
                image: '/api/placeholder/300/200',
                date: '2026-01-25',
                category: 'Workshop'
            },
            {
                title: 'Coding Competition Winners',
                image: '/api/placeholder/300/200',
                date: '2026-02-18',
                category: 'Competition'
            },
        ]);
        console.log(`✅ Seeded ${gallery.length} gallery items`);

        console.log('');
        console.log('🎉 Database seeding completed successfully!');
        console.log('');
        console.log('Summary:');
        console.log(`  👥 Members: ${members.length}`);
        console.log(`  🚀 Projects: ${projects.length}`);
        console.log(`  📅 Events: ${events.length}`);
        console.log(`  🏆 Achievements: ${achievements.length}`);
        console.log(`  📸 Gallery Items: ${gallery.length}`);
        console.log('');
        console.log('✅ Your database is now ready for testing!');

    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    } finally {
        // Close the connection
        await mongoose.connection.close();
        console.log('👋 Database connection closed');
        process.exit(0);
    }
}

// Run the seed function
seedDatabase();
