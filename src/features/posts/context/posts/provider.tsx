import React, { useState, useEffect } from "react";
import { type TPost, PostsContext } from "./context";

export function PostsProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<TPost[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          "https://my-json-server.typicode.com/typicode/demo/posts",
        );
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const createPost = (newPost: Omit<TPost, "id">) => {
    const postWithId = {
      ...newPost,
      id: posts.length > 0 ? Math.max(...posts.map((p) => p.id)) + 1 : 1,
    };
    setPosts((prev) => [...prev, postWithId]);
  };

  const editPost = (id: number, updatedData: Partial<TPost>) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedData } : p)),
    );
  };

  const deletePost = (postId: number) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  };

  return (
    <PostsContext value={{ posts, loading, createPost, editPost, deletePost }}>
      {children}
    </PostsContext>
  );
}
