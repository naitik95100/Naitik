import axios from 'axios';
import { Post } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (username: string, email: string, password: string) =>
    api.post('/register', { username, email, password }),
  
  login: (email: string, password: string) =>
    api.post('/login', { email, password }),
};

export const postsAPI = {
  getPosts: () => api.get<Post[]>('/posts'),
  
  createPost: (content: string) =>
    api.post<Post>('/posts', { content }),
  
  likePost: (postId: string) =>
    api.post<Post>(`/posts/${postId}/like`),
  
  addComment: (postId: string, content: string) =>
    api.post<Post>(`/posts/${postId}/comment`, { content }),
};

export default api;