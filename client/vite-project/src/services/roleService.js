import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5000/api' });

export const roleService = {
  getAll: (activeOnly = false) =>
    api.get(`/roles?activeOnly=${activeOnly}`).then((r) => r.data.data),
  getById: (id) => api.get(`/roles/${id}`).then((r) => r.data.data),
  create: (payload) => api.post('/roles', payload).then((r) => r.data),
  update: (id, payload) => api.put(`/roles/${id}`, payload).then((r) => r.data),
  delete: (id) => api.delete(`/roles/${id}`).then((r) => r.data),
};