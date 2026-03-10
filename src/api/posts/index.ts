import { api } from "../axios"
import type { Post } from "./types"

export async function getPosts(): Promise<Post[]> {
  const { data } = await api.get("/posts")
  return data
}

export async function createPost(payload: { title: string; content: string }) {
  const { data } = await api.post("/posts", payload)
  return data
}
