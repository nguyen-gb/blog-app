import http from "@/utils/http";

export const URL_POSTS = "posts";

const postApi = {
  getPosts: (params?: {
    page?: number;
    limit?: number;
    days?: number;
    search?: string;
  }) => http.get(URL_POSTS, { params }),

  getPostById: (postId: string) => http.get(`${URL_POSTS}/${postId}`),

  createPost: (body: { content: string }) => http.post(URL_POSTS, body),

  likePost: (postId: string) => http.post(`${URL_POSTS}/${postId}/like`),

  commentPost: (postId: string, body: { text: string; parentId?: string }) =>
    http.post(`${URL_POSTS}/${postId}/comments`, body),
};

export default postApi;
