import { http } from "./http";
import type { Post } from "../model/post";

export async function getPosts(): Promise<Post[]> {
  const { data } = await http.get<Post[]>("/posts");
  return data;
}

export async function createPost(input: Omit<Post, "id">): Promise<Post> {
  const { data } = await http.post<Post>("/posts", input);
  return data;
}
