import axios from "axios";

const API_URL = "http://localhost:3000/kelas";

export const getKelas = () => axios.get(API_URL);

export const createKelas = (data) => axios.post(API_URL, data);

export const updateKelas = (id, data) => axios.put(`${API_URL}/${id}`, data);

export const deleteKelas = (id) => axios.delete(`${API_URL}/${id}`);
