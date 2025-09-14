import { User } from "@/types/user.type";

export type Comment = {
  _id: string;
  author: User;
  text: string;
  parent?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type Post = {
  _id: string;
  author: User;
  content: string;
  likes: string[];
  comments: Comment[];
  createdAt: string;
  updatedAt: string;
};
