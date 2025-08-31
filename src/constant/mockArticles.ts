import { Article,Comment } from "@/typing/article";

export const mockArticles: Article[] = [
  {
    slug: 'how-to-learn-angularjs',
    title: 'How to Learn AngularJS',
    description: 'A comprehensive guide to learning AngularJS from scratch',
    body: 'AngularJS is a powerful JavaScript framework...',
    tagList: ['AngularJS', 'JavaScript', 'Frontend'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    favorited: false,
    favoritesCount: 15,
    author: {
      username: 'jake',
      bio: 'Frontend developer and AngularJS enthusiast',
      image: 'https://api.realworld.io/images/smiley-cyrus.jpeg',
      following: false
    }
  },
  {
    slug: 'react-vs-angularjs',
    title: 'React vs AngularJS: A Comparison',
    description: 'Comparing React and AngularJS frameworks',
    body: 'Both React and AngularJS are popular frontend frameworks...',
    tagList: ['React', 'AngularJS', 'Comparison'],
    createdAt: '2024-01-14T09:00:00Z',
    updatedAt: '2024-01-14T09:00:00Z',
    favorited: true,
    favoritesCount: 23,
    author: {
      username: 'sarah',
      bio: 'Full-stack developer',
      image: 'https://api.realworld.io/images/smiley-cyrus.jpeg',
      following: true
    }
  },
  {
    slug: 'javascript-best-practices',
    title: 'JavaScript Best Practices',
    description: 'Essential best practices for JavaScript development',
    body: 'JavaScript is a versatile language...',
    tagList: ['JavaScript', 'Best Practices'],
    createdAt: '2024-01-13T08:00:00Z',
    updatedAt: '2024-01-13T08:00:00Z',
    favorited: false,
    favoritesCount: 8,
    author: {
      username: 'jake',
      bio: 'Frontend developer and AngularJS enthusiast',
      image: 'https://api.realworld.io/images/smiley-cyrus.jpeg',
      following: false
    }
  },
  {
    slug: 'python-best-practices',
    title: 'Python Best Practices',
    description: 'Essential best practices for Python development',
    body: 'Python is a versatile language...',
    tagList: ['Python', 'Best Practices'],
    createdAt: '2024-01-12T07:00:00Z',
    updatedAt: '2024-01-12T07:00:00Z',
    favorited: false,
    favoritesCount: 8,
    author: {
      username: 'jake',
      bio: 'Frontend developer and AngularJS enthusiast',
      image: 'https://api.realworld.io/images/smiley-cyrus.jpeg',
      following: false
    }
  },
  {
    slug: 'python-best-practices',
    title: 'Python Best Practices',
    description: 'Essential best practices for Python development',
    body: 'Python is a versatile language...',
    tagList: ['Python', 'Best Practices'],
    createdAt: '2024-01-12T07:00:00Z',
    updatedAt: '2024-01-12T07:00:00Z',
    favorited: false,
    favoritesCount: 8,
    author: {
      username: 'jake',
      bio: 'Frontend developer and AngularJS enthusiast',
      image: 'https://api.realworld.io/images/smiley-cyrus.jpeg',
      following: false
    }
  },
  {
    slug: 'python-best-practices',
    title: 'Python Best Practices',
    description: 'Essential best practices for Python development',
    body: 'Python is a versatile language...',
    tagList: ['Python', 'Best Practices'],
    createdAt: '2024-01-12T07:00:00Z',
    updatedAt: '2024-01-12T07:00:00Z',
    favorited: false,
    favoritesCount: 8,
    author: {
      username: 'jake',
      bio: 'Frontend developer and AngularJS enthusiast',
      image: 'https://api.realworld.io/images/smiley-cyrus.jpeg',
      following: false
    }
  },
  {
    slug: 'python-best-practices',
    title: 'Python Best Practices',
    description: 'Essential best practices for Python development',
    body: 'Python is a versatile language...',
    tagList: ['Python', 'Best Practices'],
    createdAt: '2024-01-12T07:00:00Z',
    updatedAt: '2024-01-12T07:00:00Z',
    favorited: false,
    favoritesCount: 8,
    author: {
      username: 'jake',
      bio: 'Frontend developer and AngularJS enthusiast',
      image: 'https://api.realworld.io/images/smiley-cyrus.jpeg',
      following: false
    }
  },
  {
    slug: 'python-best-practices',
    title: 'Python Best Practices',
    description: 'Essential best practices for Python development',
    body: 'Python is a versatile language...',
    tagList: ['Python', 'Best Practices'],
    createdAt: '2024-01-12T07:00:00Z',
    updatedAt: '2024-01-12T07:00:00Z',
    favorited: false,
    favoritesCount: 8,
    author: {
      username: 'jake',
      bio: 'Frontend developer and AngularJS enthusiast',
      image: 'https://api.realworld.io/images/smiley-cyrus.jpeg',
      following: false
    }
  },
  {
    slug: 'python-best-practices',
    title: 'Python Best Practices',
    description: 'Essential best practices for Python development',
    body: 'Python is a versatile language...',
    tagList: ['Python', 'Best Practices'],
    createdAt: '2024-01-12T07:00:00Z',
    updatedAt: '2024-01-12T07:00:00Z',
    favorited: false,
    favoritesCount: 8,
    author: {
      username: 'jake',
      bio: 'Frontend developer and AngularJS enthusiast',
      image: 'https://api.realworld.io/images/smiley-cyrus.jpeg',
      following: false
    }
  }
];

export const mockComments: Comment[] = [
  {
    id: 1,
    createdAt: '2024-01-12T07:00:00Z',
    updatedAt: '2024-01-12T07:00:00Z',
    body: 'Python is a versatile language...',
    author: { username: 'jake', bio: 'Frontend developer and AngularJS enthusiast', image: 'https://api.realworld.io/images/smiley-cyrus.jpeg', following: false }
  },
  {
    id: 2,
    createdAt: '2024-01-12T07:00:00Z',
    updatedAt: '2024-01-12T07:00:00Z',
    body: 'Python is a versatile language...',
    author: { username: 'jake', bio: 'Frontend developer and AngularJS enthusiast', image: 'https://api.realworld.io/images/smiley-cyrus.jpeg', following: false }
  },
  {
    id: 3,
    createdAt: '2024-01-12T07:00:00Z',
    updatedAt: '2024-01-12T07:00:00Z',
    body: 'Python is a versatile language...',
    author: { username: 'jake', bio: 'Frontend developer and AngularJS enthusiast', image: 'https://api.realworld.io/images/smiley-cyrus.jpeg', following: false }
  }
];
