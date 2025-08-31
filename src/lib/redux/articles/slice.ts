import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { RootState } from "../store/store";
import { getArticles, getArticleBySlug, getCommentsByArticleSlug } from "./thunk";
import { Article, ArticlesResponse, ArticleResponse, CommentsResponse,Comment } from "@/typing/article";
import { ArticleFilters } from "@/lib/services/articleServices";

export interface ArticlesStateT {
  articlesList: Article[];
  totalPages: number;
  articlesCount: number;
  currentArticle: Article | null;
  getArticlesLoading: boolean;
  getArticleLoading: boolean;
  error: string | null;
  currentFilters: ArticleFilters | null;
  commentsList: Comment[];
  getCommentsLoading: boolean;
}

const initialState: ArticlesStateT = {
  articlesList: [],
  totalPages: 0,
  articlesCount: 0,
  currentArticle: null,
  getArticlesLoading: true,
  getArticleLoading: true,
  error: null,
  currentFilters: null,
  commentsList: [],
  getCommentsLoading: true,
};

export const articlesSlice = createSlice({
  name: "articles",
  initialState,
  reducers: {
    clearArticles: (state) => {
      state.articlesList = [];
      state.articlesCount = 0;
      state.currentArticle = null;
      state.error = null;
      state.currentFilters = null;
    },
    clearCurrentArticle: (state) => {
      state.currentArticle = null;
    },
    setCurrentFilters: (state, action: PayloadAction<ArticleFilters>) => {
      state.currentFilters = action.payload;
    },
  },
  extraReducers: (builder) => {
    // Get Articles
    builder.addCase(getArticles.pending, (state) => {
      state.getArticlesLoading = true;
      state.error = null;
    });
    builder.addCase(getArticles.fulfilled, (state, action: PayloadAction<ArticlesResponse>) => {
      state.articlesList = action.payload.articles;
      state.articlesCount = action.payload.articlesCount;
      state.getArticlesLoading = false;
      state.error = null;
    });
    builder.addCase(getArticles.rejected, (state, action) => {
      state.error = action.error.message || "Failed to load articles";
      state.getArticlesLoading = false;
    });

    // Get Article by Slug
    builder.addCase(getArticleBySlug.pending, (state) => {
      state.getArticleLoading = true;
      state.error = null;
      state.currentArticle = null;
    });
    builder.addCase(getArticleBySlug.fulfilled, (state, action: PayloadAction<ArticleResponse>) => {
      state.currentArticle = action.payload;
      state.getArticleLoading = false;
      state.error = null;
    });
    builder.addCase(getArticleBySlug.rejected, (state, action) => {
      state.error = action.error.message || "Failed to load article";
      state.getArticleLoading = false;
      state.currentArticle = null;
    });

    // Get Comments by Article Slug
    builder.addCase(getCommentsByArticleSlug.pending, (state) => {
      state.getCommentsLoading = true;
      state.commentsList = [];
      state.error = null;
    });
    builder.addCase(getCommentsByArticleSlug.fulfilled, (state, action: PayloadAction<CommentsResponse>) => {
      state.commentsList = action.payload;
      state.getCommentsLoading = false;
      state.error = null;
    });
    builder.addCase(getCommentsByArticleSlug.rejected, (state, action) => {
      state.error = action.error.message ||   "Failed to load comments";
      state.getCommentsLoading = false;
      state.commentsList = [];
    });
  },
});

export const articlesSelector = (state: RootState) => state.articles;
export const articlesActions = articlesSlice.actions;

export default articlesSlice.reducer;