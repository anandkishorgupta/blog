"use client";

import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPosts,
  addPost,
  editPost,
  removePost,
  selectPosts,
} from "@/store/postsSlice";

export function usePosts({ autoFetch = true } = {}) {
  const dispatch = useDispatch();
  const { items, status, error, mutating } = useSelector(selectPosts);

  useEffect(() => {
    if (autoFetch && status === "idle") {
      dispatch(fetchPosts());
    }
  }, [autoFetch, status, dispatch]);

  const refetch = useCallback(() => dispatch(fetchPosts()), [dispatch]);

  const create = useCallback(
    async (data) => {
      const result = await dispatch(addPost(data));
      return addPost.fulfilled.match(result);
    },
    [dispatch]
  );

  const update = useCallback(
    async (id, data) => {
      const result = await dispatch(editPost({ id, data }));
      return editPost.fulfilled.match(result);
    },
    [dispatch]
  );

  const remove = useCallback(
    async (id) => {
      const result = await dispatch(removePost(id));
      return removePost.fulfilled.match(result);
    },
    [dispatch]
  );

  return {
    posts: items,
    loading: status === "loading",
    error,
    mutating,
    refetch,
    create,
    update,
    remove,
  };
}

export default usePosts;
