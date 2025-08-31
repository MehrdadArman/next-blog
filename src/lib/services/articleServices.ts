import axiosApiInstance from './axiosInterceptor';
import { ArticlesResponse, ArticleResponse, CommentsResponse } from '@/typing/article';
import { getArticlesUrl, getArticleBySlugUrl, getCommentsByArticleSlugUrl } from '@/constant/urlConfig';

// Interface for article filters
export interface ArticleFilters {
  tag?: string;
  author?: string;
  favorited?: string;
  limit?: number;
  offset?: number;
}

// Get articles with optional filters
export const getArticles = async (filters?: ArticleFilters): Promise<ArticlesResponse> => {
  try {
    const params = new URLSearchParams();
    
    if (filters?.tag) params.append('tag', filters.tag);
    if (filters?.author) params.append('author', filters.author);
    if (filters?.favorited) params.append('favorited', filters.favorited);
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.offset) params.append('offset', filters.offset.toString());

    const url = filters ? `${getArticlesUrl}?${params.toString()}` : getArticlesUrl;
    
    const response = await axiosApiInstance.get<ArticlesResponse>(url);
    return response.data;
  } catch (error) {
    console.error('Error fetching articles:', error);
    throw error;
  }
};

// Get article by slug
export const getArticleBySlug = async (slug: string): Promise<ArticleResponse> => {
  try {
    const response = await axiosApiInstance.get<ArticleResponse>(getArticleBySlugUrl(slug));
    return response.data;
  } catch (error) {
    console.error('Error fetching article by slug:', error);
    throw error;
  }
};

export const getCommentsByArticleSlug = async (slug: string): Promise<CommentsResponse> => {
  try {
    const response = await axiosApiInstance.get<CommentsResponse>(getCommentsByArticleSlugUrl(slug));
    return response.data;
  } catch (error) {
    console.error('Error fetching comments by article slug:', error);
    throw error;
  }
};