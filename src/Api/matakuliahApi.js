import axios from "axios";

const API = "http://localhost:3000/matakuliah";

export const getMatakuliah = () => {
  return axios.get(API);
};

export const createMatakuliah = (data) => {
  return axios.post(API, data);
};

export const updateMatakuliah = (id, data) => {
  return axios.put(`${API}/${id}`, data);
};

export const deleteMatakuliah = (id) => {
  return axios.delete(`${API}/${id}`);
};