import { useAppDispatch } from "@/lib/hooks";
import { getCommentsByArticleSlug } from "@/lib/redux/articles/thunk";
import { articlesSelector } from "@/lib/redux/articles/slice";
import { useAppSelector } from "@/lib/redux/hooks";



export const useFetchComments = () => {
  const dispatch = useAppDispatch();
  const { commentsList, getCommentsLoading, error } = useAppSelector(articlesSelector);

  const fetchComments = async (slug: string) => {
    dispatch(getCommentsByArticleSlug(slug));
  };


  return {
    commentsList,
    getCommentsLoading,
    error,
    fetchComments
  };
};