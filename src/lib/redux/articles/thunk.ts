import { createAsyncThunk } from "@reduxjs/toolkit";

import * as articleServices from "@/lib/services/articleServices";
import { ArticlesResponse, ArticleResponse, CommentsResponse } from "@/typing/article";
import { ArticleFilters } from "@/lib/services/articleServices";

// Get Articles with optional filters
export const getArticles = createAsyncThunk<
  ArticlesResponse,
  ArticleFilters | undefined
>("articles/getArticles", async (filters) => {
  return await articleServices.getArticles(filters);
});

// Get Article by Slug
export const getArticleBySlug = createAsyncThunk<
  ArticleResponse,
  string
>("articles/getArticleBySlug", async (slug) => {
  return await articleServices.getArticleBySlug(slug);
});

// Get Comments by Article Slug
export const getCommentsByArticleSlug = createAsyncThunk<
  CommentsResponse,
  string
>("articles/getCommentsByArticleSlug", async (slug) => {
  return await articleServices.getCommentsByArticleSlug(slug);
});
