import axios from "axios";

const API_URL = "http://localhost:3001";

export const productAPI = {
  getAll: () => axios.get(`${API_URL}/products`).then((res) => res.data),
  create: (product) =>
    axios.post(`${API_URL}/products`, product).then((res) => res.data),
  update: (id, product) =>
    axios.put(`${API_URL}/products/${id}`, product).then((res) => res.data),
  delete: (id) =>
    axios.delete(`${API_URL}/products/${id}`).then((res) => res.data.id),
};

export const commentAPI = {
  getAll: (id) =>
    axios.get(`${API_URL}/products/${id}`).then((res) => res.data.comments),
};
