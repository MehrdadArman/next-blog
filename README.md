# Blog Platform 📝

## **Introduction**

A modern blog platform built with Next.js that provides a clean, responsive interface for reading articles. The platform fetches data from the RealWorld API and offers a seamless user experience for browsing and reading blog posts.

## Features

### **Posts List Page**
- **Responsive Design**: Clean, user-friendly interface that works across all devices
- **Pagination**: Efficient navigation through large collections of posts
- **Post Previews**: Display post summaries with key information
- **Search & Filter**: Easy discovery of relevant content

### **Post Details Page**
- **Full Content Display**: Complete article content with proper formatting
- **Comments Section**: View and interact with comments related to each post
- **Related Posts**: Discover more content from the same author or category
- **Social Sharing**: Share posts across various platforms

### **Technical Features**
- **RealWorld API Integration**: Fetches data from the RealWorld API for authentic blog content
- **Clean Architecture**: Well-structured codebase following best practices
- **Performance Optimized**: Fast loading times and smooth user experience
- **SEO Friendly**: Optimized for search engine visibility

## Stack

- **Next.js**: React framework for production
- **TypeScript**: Type-safe development
- **Redux Toolkit**: State management
- **Redux Thunk**: Async operations and middleware
- **Tailwind CSS**: Utility-first CSS framework
- **RealWorld API**: Data source for blog content

## Getting Started

1. Clone this repository
2. Install dependencies with `npm install`
3. Start the development server with `npm run dev`
4. Navigate to `http://localhost:3000` in your browser
5. The API endpoints are available at `http://localhost:3000/api`

## API Integration

This platform integrates with the RealWorld API to fetch:
- Blog posts and articles
- User comments and interactions
- Category and tag data

## Project Structure

```
src/
├── app/                 # Next.js app directory
│   ├── [slug]/         # Dynamic post detail pages
│   ├── api/            # API routes
│   └── components/     # Reusable UI components
├── lib/                # Utilities and services
│   ├── redux/          # State management
│   └── services/       # API service layer
└── typing/             # TypeScript type definitions
```

## Contributing

This project follows clean code practices and maintains a clear architecture. When contributing:

- Follow TypeScript best practices
- Maintain responsive design principles
- Ensure proper error handling
- Write clean, readable code
- Test across different devices and browsers
