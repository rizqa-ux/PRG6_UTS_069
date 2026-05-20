// src/config/api.js
const BASE_URL = 'http://localhost:8080/api/hewan';

export const API = {
    dashboard:    `${BASE_URL}/dashboard`,
    getAll:       `${BASE_URL}/getAll`,
    getByKategori:(jenis) => `${BASE_URL}/getByKategori/${jenis}`,
    getById:      (id) => `${BASE_URL}/getById/${id}`,
    create:       `${BASE_URL}/create`,
    delete:       (id) => `${BASE_URL}/delete/${id}`,
};