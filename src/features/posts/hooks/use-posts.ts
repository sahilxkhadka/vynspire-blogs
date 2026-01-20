import { useState, useEffect } from "react";

interface Post {
  id: number;
  title: string;
}

export const usePosts = (id?: number) => {
  const [posts, setPosts] = useState<Post[]>([]);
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
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const post = id ? (posts.find((p) => p.id === id) ?? null) : null;

  return { loading, posts, post };
};
