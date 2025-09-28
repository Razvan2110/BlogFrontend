// src/api/postsApi.js
import axiosInstance from './axiosInstance';

const postsApi = {
  getAll: () => axiosInstance.get('/posts'),
  getById: (id) => axiosInstance.get(`/posts/${id}`),
  create: (post) => axiosInstance.post('/posts', post),
  update: (id, post) => axiosInstance.put(`/posts/${id}`, post),
  delete: (id) => axiosInstance.delete(`/posts/${id}`)
};

export default postsApi;
