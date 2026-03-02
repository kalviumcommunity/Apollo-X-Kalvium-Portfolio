# Contributing to Apollo x Kalvium Portfolio

Thank you for your interest in contributing to the Apollo x Kalvium Portfolio! This document provides guidelines and instructions for contributing to our project. We welcome all types of contributions, from content updates to feature enhancements.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Types of Contributions](#types-of-contributions)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Contribution Guidelines](#contribution-guidelines)
- [Review Process](#review-process)
- [Recognition](#recognition)

## 🤝 Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md). Please read it to understand the expectations for all contributors.

**Key principles:**
- Be respectful and inclusive
- Welcome newcomers and help them get started
- Provide constructive feedback
- Focus on what's best for the community
- Show empathy towards other contributors

For full details, enforcement guidelines, and reporting procedures, please see our [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) file.

## 🎯 Types of Contributions

We welcome various types of contributions:

### 1. Content Updates 📝
- **Achievements**: Add real awards, recognitions, and milestones
- **Events**: Update with actual workshops, hackathons, and meetups
- **Projects**: Include detailed project descriptions and showcases
- **Team Information**: Add team member profiles and bios
- **Images**: Contribute high-quality photos and graphics

### 2. Feature Development 🚀
- **UI/UX Improvements**: Enhance design and user experience
- **New Components**: Add reusable React components
- **Functionality**: Implement contact forms, search, filtering, etc.
- **Performance**: Optimize loading times and responsiveness
- **Accessibility**: Improve accessibility features

### 3. Bug Fixes 🐛
- **Visual Issues**: Fix layout problems and styling bugs
- **Functionality**: Resolve broken links or features
- **Cross-browser**: Ensure compatibility across browsers
- **Mobile**: Fix mobile responsiveness issues

### 4. Documentation 📚
- **Code Comments**: Add clear, helpful comments
- **README Updates**: Improve setup and usage instructions
- **API Documentation**: Document component props and usage
- **Tutorials**: Create guides for contributors

### 5. Testing & Quality Assurance 🧪
- **Manual Testing**: Test features across devices and browsers
- **Automated Tests**: Add unit and integration tests
- **Code Review**: Review others' contributions
- **Performance Testing**: Monitor and improve site performance

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- Git installed and configured
- Code editor (VS Code recommended)
- Basic knowledge of React/Next.js and Tailwind CSS

### Fork and Clone

1. **Fork the repository**
   - Click the "Fork" button on GitHub
   - This creates your personal copy of the project

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/apolloxkalvium_portfolio.git
   cd apolloxkalvium_portfolio
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/apolloxkalvium_portfolio.git
   ```

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Set up your database** ⚠️ **REQUIRED**
   ```bash
   # Copy the environment template
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your MongoDB connection string:
   - Get a free MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
   - Or use a local MongoDB instance
   - Replace `MONGODB_URI` with your connection string
   - Update `ADMIN_USERNAME` and `ADMIN_PASSWORD` if needed

6. **Seed the database with test data**
   ```bash
   npm run seed
   ```
   
   This will populate your database with sample data for:
   - Team members
   - Projects
   - Events
   - Achievements
   - Gallery items
   
   **Note**: Without seeded data, pages will be empty and you won't be able to test properly!

7. **Start development server**
   ```bash
   npm run dev
   ```

## 🔄 Development Workflow

### 1. Create a Branch

```bash
# Sync with upstream
git checkout main
git pull upstream main

# Create and switch to a new branch
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-description
# or
git checkout -b content/section-name
```

### 2. Make Changes

- Follow our coding standards (see below)
- Test your changes locally
- Commit regularly with clear messages

### 3. Commit Guidelines

```bash
# Good commit messages:
git commit -m "Add team member profiles to About Us page"
git commit -m "Fix navbar mobile responsiveness issue"
git commit -m "Update project showcases with real data"
git commit -m "Implement dark mode toggle functionality"

# Use conventional commit format when possible:
# feat: new feature
# fix: bug fix
# docs: documentation changes
# style: formatting, missing semicolons, etc.
# refactor: code restructuring
# test: adding tests
# chore: maintenance
```

### 4. Push and Submit PR

```bash
# Push your changes
git push origin your-branch-name

# Then create a Pull Request on GitHub
```

## 📏 Contribution Guidelines

### Content Guidelines

#### Adding Real Content
- **Replace Placeholders**: Look for `[Placeholder Text]` and replace with actual content
- **Maintain Consistency**: Follow existing formatting and style patterns
- **Quality Standards**: Use high-resolution images and error-free text
- **Accuracy**: Ensure all information is current and accurate

#### Image Guidelines
- **Format**: Use WebP, PNG, or JPG formats
- **Size**: Optimize file size while maintaining quality
- **Dimensions**: Follow existing image ratios in each section
- **Attribution**: Include proper credits if using external images
- **Alt Text**: Always include descriptive alt text for accessibility

### Code Guidelines

#### React/Next.js Standards
```javascript
// Use functional components with hooks
export default function ComponentName() {
  const [state, setState] = useState(initialValue);
  
  return (
    <div className="container">
      {/* Component content */}
    </div>
  );
}

// Proper import organization
import React from 'react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import CustomComponent from '../components/CustomComponent';
```

#### Styling with Tailwind CSS
```javascript
// Use consistent spacing and color schemes
<div className="max-w-6xl mx-auto px-4 py-16">
  <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
    Title
  </h1>
  <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
    Description
  </p>
</div>

// Follow existing color patterns:
// - Primary: blue-600/blue-400
// - Secondary: gray-600/gray-300
// - Success: green-600/green-400
// - Warning: orange-600/orange-400
// - Error: red-600/red-400
```

#### Component Structure
```javascript
// Organize components logically
export default function PageName() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header Section */}
      <section className="py-20 px-4">
        {/* Header content */}
      </section>
      
      {/* Main Content */}
      <section className="py-16 px-4">
        {/* Main content */}
      </section>
      
      {/* Contributors Note */}
      <div className="mt-16 p-6 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 rounded-r-lg">
        {/* Contributor guide */}
      </div>
    </div>
  );
}
```

### File Organization

```
app/
├── page.jsx               # Home page
├── layout.jsx            # Root layout
├── globals.css            # Global styles
├── achievements/
│   └── page.jsx          # Achievements page
├── events/
│   └── page.jsx          # Events page
├── projects/
│   └── page.jsx          # Projects page
└── us/
    └── page.jsx          # About Us page

components/
├── Navbar.jsx            # Navigation component
├── Footer.jsx            # Footer component (if added)
└── [ComponentName].jsx   # New components

public/
├── images/
│   ├── team/              # Team member photos
│   ├── projects/          # Project screenshots
│   └── events/            # Event photos
└── icons/                 # Icon assets
```

## 🔍 Review Process

### Pull Request Requirements

1. **Clear Description**: Explain what changes you made and why
2. **Screenshots**: Include before/after screenshots for UI changes
3. **Testing**: Confirm your changes work across different devices
4. **Documentation**: Update relevant docs if needed

### PR Template

```markdown
## Description
Brief description of changes made

## Type of Change
- [ ] Content update
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Style/UI improvement

## Testing
- [ ] Tested locally on desktop
- [ ] Tested on mobile devices
- [ ] Checked dark mode compatibility
- [ ] Verified all links work

## Screenshots
[Add screenshots here]

## Additional Notes
Any additional context or notes for reviewers
```

### Review Criteria

Your PR will be reviewed for:

- **Functionality**: Does it work as intended?
- **Code Quality**: Is the code clean and maintainable?
- **Design Consistency**: Does it match the existing design system?
- **Performance**: Does it maintain good performance?
- **Accessibility**: Is it accessible to all users?
- **Mobile Responsiveness**: Does it work on all screen sizes?

### Review Timeline

- **Initial Review**: Within 2-3 business days
- **Feedback Response**: Contributors should respond within 1 week
- **Final Decision**: Maintainers will make final decisions within 1 week of submission

## 🏆 Recognition

We value all contributions! Contributors will be recognized through:

### GitHub Recognition
- **Contributors Section**: Added to repository contributors
- **Commit History**: Permanent record of your contributions
- **Release Notes**: Major contributions mentioned in releases

### Portfolio Recognition
- **Contributors Page**: Dedicated page for active contributors (planned)
- **About Section**: Recognition for significant contributors
- **Special Mentions**: Call-outs for exceptional contributions

### Community Recognition
- **Social Media**: Shout-outs for major contributions
- **Events**: Recognition at community events
- **Networking**: Introduction to other contributors and team members

## 📞 Getting Help

### Questions or Issues?

1. **Check Existing Issues**: See if someone else has the same question
2. **Create New Issue**: Use issue templates for bug reports or feature requests
3. **Discussions**: Use GitHub Discussions for general questions
4. **Contact Maintainers**: Reach out directly for urgent matters

### Communication Channels

- **GitHub Issues**: Bug reports and feature requests
- **GitHub Discussions**: General questions and community chat
- **Email**: [Add project email] for private matters
- **Social Media**: [Add relevant social media handles]

### Common Questions

**Q: I'm new to React/Next.js. Can I still contribute?**
A: Absolutely! Start with content contributions and gradually learn the technical aspects.

**Q: How do I know what to work on?**
A: Check issues labeled "good first issue" or "help wanted" for beginner-friendly tasks.

**Q: Can I work on multiple issues at once?**
A: It's better to focus on one contribution at a time to ensure quality.

**Q: What if my PR is rejected?**
A: Don't worry! We'll provide feedback to help you improve. Most rejections are just requests for changes.

## 📝 License

By contributing to this project, you agree that your contributions will be licensed under the same license as the project (MIT License).

---

Thank you for contributing to Apollo x Kalvium Portfolio! Your efforts help make this project better for everyone. 🎉

**Happy Contributing!** 🚀