import { apiClient, apiFetch } from "../../../shared/api/httpClient";

export const listBlogPosts = () => apiFetch("/express/blog");
export const createBlogPost = (post) => apiClient.post("/express/blog", post);
export const updateBlogPost = (postId, post) =>
  apiClient.patch(`/express/blog/${encodeURIComponent(postId)}`, post);
export const deleteBlogPost = (postId) =>
  apiFetch(`/express/blog/${encodeURIComponent(postId)}`, {
    method: "DELETE",
  });
