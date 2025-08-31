import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { getArticleBySlug } from '@/lib/redux/articles/thunk';
import { articlesSelector } from '@/lib/redux/articles/slice';
import { Article } from '@/typing/article';

interface UseFetchArticleReturn {
  article: Article | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
  fetchArticle: () => void;
}

export const useFetchArticle = (slug: string): UseFetchArticleReturn => {
  const dispatch = useAppDispatch();
  const { currentArticle, getArticleLoading, error } = useAppSelector(articlesSelector);

  const fetchArticle = () => {
    dispatch(getArticleBySlug(slug));
  };

  const refetch = () => {
    fetchArticle();
  };

  return {
    article: currentArticle,
    loading: getArticleLoading,
    fetchArticle,
    error,
    refetch
  };
};
