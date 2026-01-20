import { useContext } from "react";
import { PostsContext } from "../context/posts/context";

export const usePosts = (id?: number) => {
  const context = useContext(PostsContext);

  if (!context) {
    throw new Error("usePosts must be used within a PostsProvider");
  }

  const { posts, loading, createPost, editPost, deletePost } = context;

  const post = id ? (posts.find((p) => p.id === id) ?? null) : null;

  return {
    posts,
    loading,
    post,
    createPost,
    editPost,
    deletePost,
  };
};
