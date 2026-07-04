import axios from "axios";

const API =
  "http://localhost:3000/dosen";

export const getDosen = () =>
  axios.get(API);

export const storeDosen = (data) =>
  axios.post(API, data);

export const updateDosen = (
  id,
  data
) => axios.put(`${API}/${id}`, data);

export const deleteDosen = (id) =>
  axios.delete(`${API}/${id}`);