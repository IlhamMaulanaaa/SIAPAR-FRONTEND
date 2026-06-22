import { request } from '../lib/http';

function resource(path) {
  return {
    list: () => request(path),
    detail: (id) => request(`${path}/${id}`),
    create: (payload) =>
      request(path, { method: 'POST', body: JSON.stringify(payload) }),
    update: (id, payload) =>
      request(`${path}/${id}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      }),
    remove: (id) => request(`${path}/${id}`, { method: 'DELETE' }),
  };
}

export const api = {
  auth: {
    login: (payload) =>
      request('/auth/login', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
  },
  dashboard: {
    summary: () => request('/dashboard/summary'),
  },
  apar: resource('/apar'),
  lokasi: resource('/lokasi'),
  teknisi: resource('/teknisi'),
  jadwal: resource('/jadwal'),
  riwayat: resource('/riwayat'),
  notifikasi: {
    byUser: (userId) => request(`/notifikasi/user/${userId}`),
    unread: (userId) => request(`/notifikasi/user/${userId}/unread`),
    markAsRead: (id) =>
      request(`/notifikasi/${id}/read`, { method: 'PUT' }),
  },
};
