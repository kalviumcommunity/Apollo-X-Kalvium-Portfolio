# Apollo x Kalvium Portfolio

Welcome to the official portfolio website of **Apollo x Kalvium** - a collaborative organization that bridges innovative technology with educational excellence. This portfolio showcases our achievements, events, projects, and the passionate team behind our mission.

## 🌟 About Apollo x Kalvium

Apollo x Kalvium represents the fusion of Apollo's visionary approach to technology and Kalvium's commitment to educational excellence. Together, we create transformative experiences that inspire, educate, and empower the next generation of technologists and innovators.

## 🚀 Portfolio Features

- **Home**: Introduction and overview of Apollo x Kalvium
- **Achievements**: Showcase of awards, recognitions, and milestones
- **Events**: Workshops, hackathons, and community gatherings
- **Projects**: Innovative solutions and creative applications
- **About Us**: Meet our team, values, and story
- **Responsive Design**: Optimized for all devices
- **Dark Mode Support**: Toggle between light and dark themes
- **Modern UI**: Clean, professional design with smooth animations

## 🛠 Tech Stack

- **Framework**: Next.js 16.1.6
- **Frontend**: React 19.2.3
- **Styling**: Tailwind CSS 4
- **Database**: MongoDB with Mongoose 8.4.0
- **Language**: JavaScript/React
- **Font**: Geist (Next.js optimized fonts)
- **Deployment**: Ready for Vercel, Netlify, or any modern hosting platform

## 📦 Project Setup

### Prerequisites
- Node.js 18+ installed on your machine
- npm, yarn, pnpm, or bun package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/apolloxkalvium_portfolio.git
   cd apolloxkalvium_portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   # or
   bun dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the portfolio in action.

### Database Setup

This portfolio uses MongoDB as its database. Follow these steps to set up the database:

1. **Create a MongoDB database**
   - Sign up for [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier available)
   - Or use a local MongoDB instance

2. **Configure environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=your_mongodb_connection_string_here
   ADMIN_USERNAME=your_admin_username
   ADMIN_PASSWORD=your_admin_password
   ```

3. **Seed the database with sample data**
   After setting up the environment variables, run the seed script:
   ```bash
   npm run seed
   ```
   
   This will populate your database with:
   - Sample team members
   - Project entries
   - Events and workshops
   - Achievements and awards
   - Gallery images
   
   You should see output confirming the seeding process:
   ```
   🌱 Starting database seeding...
   ✅ Connected to MongoDB
   🗑️  Clearing existing data...
   👥 Seeding members...
   🚀 Seeding projects...
   📅 Seeding events...
   🏆 Seeding achievements...
   📸 Seeding gallery items...
   🎉 Database seeding completed successfully!
   ```

**Note**: The seed script will clear existing data before inserting new sample data. If you already have data in your database, back it up before running the seed script.

## 🔧 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint for code quality checks
- `npm run seed` - Populate the database with sample data (requires MongoDB setup)

## 📁 Project Structure

```
apolloxkalvium_portfolio/
├── app/
│   ├── globals.css
│   ├── layout.jsx
│   ├── page.jsx
│   ├── api/
│   │   ├── members/
│   │   ├── projects/
│   │   ├── events/
│   │   ├── achievements/
│   │   ├── gallery/
│   │   └── change-requests/
│   ├── admin/
│   ├── achievements/
│   │   └── page.jsx
│   ├── events/
│   │   └── page.jsx
│   ├── gallery/
│   │   └── page.jsx
│   ├── projects/
│   │   └── page.jsx
│   └── us/
│       └── page.jsx
├── lib/
│   ├── db.js
│   ├── models/
│   │   ├── Member.js
│   │   ├── Project.js
│   │   ├── Event.js
│   │   ├── Achievement.js
│   │   ├── Gallery.js
│   │   └── ChangeRequest.js
│   └── operations/
│       ├── memberOperations.js
│       ├── projectOperations.js
│       ├── eventOperations.js
│       ├── achievementOperations.js
│       ├── galleryOperations.js
│       └── changeRequests.js
├── scripts/
│   └── seed.js
├── public/
├── .env.local (create this file)
├── .env.example
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
├── package.json
├── postcss.config.mjs
└── README.md
```

## 🎨 Customization

All pages are designed with placeholder content and contributor-friendly sections. You can:

1. **Update Content**: Replace placeholder text with actual information
2. **Add Images**: Include real photos, project screenshots, and team pictures
3. **Modify Styling**: Customize colors, fonts, and layouts using Tailwind CSS
4. **Add Features**: Implement additional functionality like contact forms, galleries, etc.

## 🤝 Contributing

We welcome contributions from the community! This portfolio is designed to be a collaborative effort where contributors can:

- Add real content and information
- Improve design and user experience
- Implement new features
- Fix bugs and optimize performance
- Update documentation

### ⚠️ Important: Database Setup for Contributors

**BEFORE YOU START CONTRIBUTING**, you MUST set up your own MongoDB database for testing:

1. **Copy the environment template**
   ```bash
   cp .env.example .env.local
   ```

2. **Add your MongoDB URI**
   - Open `.env.local` and replace `MONGODB_URI` with your own MongoDB connection string
   - You can use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier) or a local MongoDB instance
   - Update `ADMIN_USERNAME` and `ADMIN_PASSWORD` as needed

3. **Seed the database with sample data**
   ```bash
   npm run seed
   ```
   This will populate your database with test data for all collections (members, projects, events, achievements, gallery)

**Why is this required?**
- This portfolio fetches data from MongoDB backend
- Without a seeded database, pages will be empty and you won't be able to test your changes
- The seed data provides a consistent testing environment for all contributors

### Types of Contributions

1. **Content Updates**: Add real achievements, events, projects, and team information
2. **Feature Enhancement**: Implement new functionality and user experience improvements
3. **Bug Fixes**: Resolve issues and optimize performance
4. **Documentation**: Improve README, add code comments, and create guides
5. **Design Improvements**: Enhance UI/UX and visual design elements

### Quick Start for Contributors

1. Fork the repository
2. Clone your fork and install dependencies
3. **Set up your database** (see "Database Setup for Contributors" section above)
4. Create a feature branch (`git checkout -b feature/amazing-feature`)
5. Make your changes following our contribution guidelines
6. Test your changes locally (with the seeded database)
7. Commit your changes (`git commit -m 'Add some amazing feature'`)
8. Push to the branch (`git push origin feature/amazing-feature`)
9. Open a Pull Request

For detailed contribution guidelines, please read our [CONTRIBUTING.md](CONTRIBUTING.md) file.

### Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md). We are committed to providing a welcoming and inclusive environment for all contributors.

## 📝 Content Guidelines

When adding content to the portfolio:

- **Achievements**: Include specific dates, descriptions, and significance
- **Events**: Add real event details, dates, and registration information
- **Projects**: Provide project descriptions, technologies used, and links
- **Team**: Include real team member information, roles, and social links
- **Images**: Use high-quality, relevant images with proper attribution

## 🌐 Deployment

The portfolio is ready for deployment on various platforms:

### Vercel (Recommended)
1. Import your repository to Vercel
2. Deploy automatically with zero configuration

### Netlify
1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `out` (if using static export)

### Other Platforms
Follow the platform-specific instructions for Next.js applications.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🔗 Links

- **Live Website**: [Coming Soon]
- **Apollo**: [Add Apollo's website/social links]
- **Kalvium**: [Add Kalvium's website/social links]
- **GitHub Organization**: [Add your GitHub organization link]

## 📞 Contact

For questions, suggestions, or collaboration opportunities, please reach out:

- **Email**: [Add contact email]
- **GitHub Issues**: Use the Issues tab for bug reports and feature requests
- **Social Media**: [Add relevant social media links]

---

**Built with ❤️ by Apollo x Kalvium**

*This portfolio is a living document that grows with our organization. Every contribution makes it better!*
