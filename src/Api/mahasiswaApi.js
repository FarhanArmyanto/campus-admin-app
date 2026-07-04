import axios from "axios";

const API_URL = "http://localhost:3000/mahasiswa";

export const getMahasiswa = () => axios.get(API_URL);

export const createMahasiswa = (data) => axios.post(API_URL, data);

export const updateMahasiswa = (id, data) =>
  axios.put(`${API_URL}/${id}`, data);

export const deleteMahasiswa = (id) => axios.delete(`${API_URL}/${id}`);
