'use client';

import React from 'react';
import { Comment } from '@/typing/article';
import { formatDistanceToNow } from 'date-fns';
import { User } from 'lucide-react';

interface CommentCardProps {
  comments: Comment[];
  className?: string;
}

export default function CommentCard({ comments, className }: CommentCardProps) {
  const formatDate = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), { addSuffix: true });
    } catch {
      return '-';
    }
  };

  return (
    <>
      {comments.map((comment) => (
        <div className={`border-b border-gray-100 pb-6 last:border-b-0 ${className || ''}`}>
          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
              <div className="w-full h-full flex items-center justify-center bg-gray-300">
                  <User className="w-4 h-4 text-gray-500" />
                </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h4 className="font-semibold text-gray-900">
                  {comment.author.username}
                </h4>
                <span className="text-sm text-gray-500">
                  {formatDate(comment.createdAt)}
                </span>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {comment.body}
              </p>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}