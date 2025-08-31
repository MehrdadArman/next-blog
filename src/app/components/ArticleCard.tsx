'use client';

import React from 'react';
import Link from 'next/link';
import { Article } from '@/typing/article';
import { formatDistanceToNow } from 'date-fns';
import { Heart, Bookmark, Share2, User } from 'lucide-react';
import clsx from 'clsx';


interface ArticleCardProps {
  article: Article;
  className?: string;
  onFavorite?: (slug: string) => void;
  onBookmark?: (slug: string) => void;
  onShare?: (slug: string) => void;
}

export default function ArticleCard({
  article,
  className,
  onFavorite,
  onBookmark,
  onShare,
}: ArticleCardProps) {
  const handleFavorite = () => {
    onFavorite?.(article.slug);
  };

  const handleBookmark = () => {
    onBookmark?.(article.slug);
  };

  const handleShare = () => {
    onShare?.(article.slug);
  };

  const formatDate = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch {
      return '-';
    }
  };

  return (
    <article className={clsx(
      'bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden',
      'border border-gray-200',
      className
    )}>
      {/* Article Header */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                <div className="w-full h-full flex items-center justify-center bg-gray-300">
                  <User className="w-5 h-5 text-gray-500" />
                </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                {article.author.username}
              </h3>
              <p className="text-sm text-gray-500">
                {formatDate(article.createdAt)}
              </p>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handleFavorite}
              className={clsx(
                'p-2 rounded-full transition-colors',
                article.favorited
                  ? 'text-red-500 bg-red-50 hover:bg-red-100'
                  : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
              )}
              title={article.favorited ? 'Unfavorite' : 'Favorite'}
            >
              <Heart className={clsx('w-4 h-4', article.favorited && 'fill-current')} />
            </button>
            <button
              onClick={handleBookmark}
              className="p-2 rounded-full text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-colors"
              title="Bookmark"
            >
              <Bookmark className="w-4 h-4" />
            </button>
            <button
              onClick={handleShare}
              className="p-2 rounded-full text-gray-400 hover:text-green-500 hover:bg-green-50 transition-colors"
              title="Share"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Article Content */}
        <div className="mb-4">
          <Link href={`/${article.slug}`}>
            <h2 className="text-xl font-bold text-gray-900 mb-2 hover:text-blue-600 transition-colors cursor-pointer">
              {article.title}
            </h2>
          </Link>
          <p className="text-gray-600 text-sm leading-relaxed mb-3">
            {article.description}
          </p>
          <p className="text-gray-700 text-sm leading-relaxed line-clamp-3">
            {article.body}
          </p>
        </div>

        {/* Tags */}
        {article.tagList.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {article.tagList.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full hover:bg-gray-200 transition-colors cursor-pointer"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Article Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span className="flex items-center space-x-1">
              <Heart className="w-4 h-4" />
              <span>{article.favoritesCount}</span>
            </span>
            <span>•</span>
            <Link href={`/${article.slug}`}>
              <span>Read more</span>
            </Link>
          </div>
          
          <div className="text-xs text-gray-400">
            Updated {formatDate(article.updatedAt)}
          </div>
        </div>
      </div>
    </article>
  );
}
