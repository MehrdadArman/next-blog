'use client';

import React, { useEffect } from 'react';
import { useFetchArticles } from '@/hooks/useFetchArticles';
import ArticleCard from './ArticleCard';
import Skeleton from '@/components/Skeleton';
import Button from '@/components/buttons/Button';


interface ArticlesListProps {}

export const ArticlesList: React.FC<ArticlesListProps> = () => {
  const {
    getArticlesLoading,
    articlesList,
    articlesCount,
    currentFilters,
    totalPages,
    handleFilterChange,
    fetchArticles,
  } = useFetchArticles();

  useEffect(() => {
    fetchArticles();
  }, []);

  if(getArticlesLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
         <Skeleton className="w-12 h-12 rounded-full" />
      </div>
    );
  }


  if(articlesList.length === 0 && !getArticlesLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-400 text-6xl mb-4">📄</p>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No articles found</h3>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4">
  
      {/* Results Info */}
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Articles</h1>
          <p className="text-gray-600">
            {`${articlesCount} article${articlesCount !== 1 ? 's' : ''} found`}
          </p>
        </div>
      </div>

      <div className="space-y-4">
          {articlesList.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
      </div>

      

        <div className="mt-8 flex justify-center items-center space-x-2">
          <Button
            onClick={() => handleFilterChange('offset', ((currentFilters.offset ?? 0) - (currentFilters.limit ?? 0)).toString())}
            disabled={currentFilters.offset === 0}
            className="px-4 py-2"
          >
            Previous
          </Button>
          
          <div className="flex items-center space-x-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const page = Math.max(1, Math.min(totalPages - 4, (currentFilters.offset ?? 0) - 2)) + i;
              return (
                <Button
                  key={page}
                  onClick={() => handleFilterChange('offset', ((page - 1) * (currentFilters.limit ?? 0)).toString())}
                  variant={currentFilters.offset === page ? 'primary' : 'outline'}
                  className="px-3 py-2 min-w-[40px]"
                >
                  {page}
                </Button>
              );
            })}
          </div>
          
          <Button
            onClick={() => handleFilterChange('offset', ((currentFilters.offset ?? 0) + (currentFilters.limit ?? 0)).toString())}
            disabled={currentFilters.offset === totalPages}
            className="px-4 py-2"
          >
            Next
          </Button>
        </div>
      
    </div>
  );
};
