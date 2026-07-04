import axios from "axios";

const API_URL =
  "http://localhost:3000/users";

export const registerUser = async (
  data
) => {
  const response =
    await axios.post(
      API_URL,
      data
    );

  return response.data;
};

export const loginUser = async (
  username,
  password
) => {
  const response =
    await axios.get(
      `${API_URL}?username=${encodeURIComponent(
        username
      )}`
    );

  const users =
    response.data || [];

  return (
    users.find(
      (user) =>
        String(user.password) ===
        String(password)
    ) || null
  );
};