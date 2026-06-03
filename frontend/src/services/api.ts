import api from "./authService";

export const forumService = {
  getCategories: () => api.get("/forum/categories/").then((r) => r.data),
  getPosts: (params?: Record<string, string>) =>
    api.get("/forum/posts/", { params }).then((r) => r.data),
  getPost: (id: number) => api.get(`/forum/posts/${id}/`).then((r) => r.data),
  createPost: (data: Record<string, unknown>) =>
    api.post("/forum/posts/", data).then((r) => r.data),
  upvotePost: (id: number) =>
    api.post(`/forum/posts/${id}/upvote/`).then((r) => r.data),
  getComments: (postId: number) =>
    api.get(`/forum/posts/${postId}/comments/`).then((r) => r.data),
  addComment: (postId: number, content: string) =>
    api.post(`/forum/posts/${postId}/comments/`, { content }).then((r) => r.data),
};

export const eventService = {
  getEvents: (params?: Record<string, string>) =>
    api.get("/events/", { params }).then((r) => r.data),
  getEvent: (id: number) => api.get(`/events/${id}/`).then((r) => r.data),
};

export const universityService = {
  getUniversities: () => api.get("/universities/").then((r) => r.data),
  getUniversity: (id: string | number) =>
    api.get(`/universities/${id}/`).then((r) => r.data),
};

export const experienceService = {
  getExperiences: (params?: Record<string, string>) =>
    api.get("/experiences/", { params }).then((r) => r.data),
};
