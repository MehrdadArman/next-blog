import { isProd } from "./env";


// **  base url of our api
export const baseUrl: string =
  isProd ? "https://api.com" : "http://localhost:3000/api";



// **  Articles
export const getArticlesUrl = `${baseUrl}/articles`;
export const getArticleBySlugUrl = (slug: string) => {
  return `${baseUrl}/articles/${slug}`;
};
export const getCommentsByArticleSlugUrl = (slug: string) => {
  return `${baseUrl}/articles/${slug}/comments`;
};