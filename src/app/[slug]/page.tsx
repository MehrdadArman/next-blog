'use client';

import { useFetchArticle } from '@/hooks/useFetchArticle';
import { useParams } from 'next/navigation';
import { useEffect } from 'react';
import CommentCard from '../components/CommentCard';
import { useFetchComments } from '@/hooks/useFetchComments';


export default function ArticlePage() {
  const { slug } = useParams();
  const { article, loading, error,fetchArticle} = useFetchArticle(slug as string);
  const { commentsList, getCommentsLoading, error: commentsError, fetchComments } = useFetchComments();


  useEffect(() => {
    fetchArticle();
    fetchComments(slug as string);
  }, []);

  if (loading) {
    return <div className='container max-w-4xl mx-auto px-4'>Loading...</div>;
  }
  if (!article) {
    return <div className='container max-w-4xl mx-auto px-4'>Article not found</div>;
  }

  if (error && !loading) {
    return <div className='container max-w-4xl mx-auto px-4'>Error: {error}</div>;
  }
  return (
    <div className='container max-w-4xl mx-auto px-4 mt-12'>
      <article className='space-y-8'>
        <div className='flex items-center text-sm text-muted-foreground mb-4 gap-2'>
          <span className='font-medium text-foreground'>
            By {article.author.username}
          </span>
          <span>•</span>
          <span>{article.createdAt}</span>
          <span>•</span>
          <span>{article.favoritesCount} favorites</span>
        </div>

        <h1 className='text-4xl font-bold text-foreground mb-4'>
          {article.title}
        </h1>

        <p className='text-xl text-muted-foreground leading-relaxed'>
          {article.description}
        </p>

        {article.tagList.length > 0 && (
          <div className='flex flex-wrap gap-2 mt-4'>
            {article.tagList.map((tag) => (
              <span key={tag} className='px-2 py-1 bg-gray-200 rounded-full text-sm'>
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className='prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-a:text-primary'>
          {article.body}
        </div>
      </article>

      <div className='mt-8 border-t pt-8'>
        <CommentCard comments={commentsList}/>
      </div>
    </div>
  );
};
