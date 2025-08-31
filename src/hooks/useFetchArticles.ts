import {  Article } from '@/typing/article';
import {getArticles} from '@/lib/redux/articles/thunk';
import {  ArticleFilters } from '@/lib/services/articleServices';
import { articlesActions, articlesSelector } from '@/lib/redux/articles/slice';
import { useAppDispatch } from '@/lib/redux/hooks';
import { useAppSelector } from '@/lib/hooks';

interface UseFetchArticlesReturn {
  articlesList: Article[];
  articlesCount: number;
  getArticlesLoading: boolean;
  currentFilters: ArticleFilters;
  totalPages: number;
  currentArticle: Article | null;
  getArticleLoading: boolean;
  fetchArticles: (newFilters?: ArticleFilters) => void;
  handleFilterChange: (key: string, value: string) => void;
}

export const useFetchArticles = (): UseFetchArticlesReturn => {
  const dispatch = useAppDispatch();
  const { articlesList, articlesCount, getArticlesLoading, currentFilters, totalPages, currentArticle, getArticleLoading,  } = useAppSelector(articlesSelector);

 
  const fetchArticles = async (newFilters?: ArticleFilters) => {
    dispatch(getArticles({
      ...(newFilters || currentFilters)
    }));
  };

  const handleFilterChange = (key: string, value: string) => {
    if(!currentFilters) return ;
    dispatch(articlesActions.setCurrentFilters({ ...currentFilters, [key]: value }));
  };

  return {
    articlesList,
    articlesCount,
    getArticlesLoading,
    fetchArticles,
    totalPages,
    currentArticle,
    getArticleLoading,
    handleFilterChange,
    currentFilters: currentFilters || {} as ArticleFilters,
  };
};
