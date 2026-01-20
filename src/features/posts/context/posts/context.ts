import { createContext } from "react";

export type TPost = {
  id: number;
  title: string;
};

export interface PostsContextType {
  posts: TPost[];
  loading: boolean;
  createPost: (post: Omit<TPost, "id">) => void;
  editPost: (id: number, data: Partial<TPost>) => void;
  deletePost: (id: number) => void;
}

export const PostsContext = createContext<PostsContextType | undefined>(
  undefined,
);
