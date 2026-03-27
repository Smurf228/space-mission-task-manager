import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
});

export const missionsApi = {
  getAll: (params = {}) => {
    const query = {};
    if (params.status) query.status = params.status;
    if (params.priority) query.priority = params.priority;
    if (params.planetId) query.planetId = params.planetId;
    if (params.sort) query.sort = params.sort;
    return api.get('/missions', { params: query }).then((r) => r.data);
  },
  getOne: (id) => api.get(`/missions/${id}`).then((r) => r.data),
  create: (data) => api.post('/missions', data).then((r) => r.data),
  update: (id, data) => api.put(`/missions/${id}`, data).then((r) => r.data),
  updateStatus: (id, status) => api.patch(`/missions/${id}/status`, { status }).then((r) => r.data),
  delete: (id) => api.delete(`/missions/${id}`).then((r) => r.data),
};

export const planetsApi = {
  getAll: () => api.get('/planets').then((r) => r.data),
  create: (data) => api.post('/planets', data).then((r) => r.data),
  update: (id, data) => api.put(`/planets/${id}`, data).then((r) => r.data),
  delete: (id) => api.delete(`/planets/${id}`).then((r) => r.data),
};

export const statsApi = {
  get: () => api.get('/stats').then((r) => r.data),
};
