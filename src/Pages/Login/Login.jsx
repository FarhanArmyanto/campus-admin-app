import { useState } from "react";
import {
  successToast,
  errorToast,
} from "../../Helpers/ToastHelper";

import { loginUser } from "../../Api/authApi";

const Login = ({
  onLogin,
  onRegister,
}) => {
  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      errorToast(
        "Username dan Password wajib diisi"
      );
      return;
    }

    try {
      const data = await loginUser(
        username,
        password
      );

      if (data) {
        successToast("Login berhasil");

        onLogin(data);
      } else {
        errorToast(
          "Username atau Password salah"
        );
      }
    } catch (error) {
      console.error(error);

      errorToast(
        "Gagal terhubung ke server"
      );
    }
  };

  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">
      <div
        className="card shadow-lg border-0"
        style={{
          width: "420px",
          borderRadius: "15px",
        }}
      >
        <div className="card-body p-4">

          <div className="text-center mb-4">
            <h2 className="fw-bold text-primary">
              Login Admin
            </h2>

            <p className="text-muted">
              Sistem Informasi Kampus
            </p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">
                Username
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Masukkan username"
                value={username}
                onChange={(e) =>
                  setUsername(
                    e.target.value
                  )
                }
              />
            </div>

            <div className="mb-4">
              <label className="form-label">
                Password
              </label>

              <input
                type="password"
                className="form-control"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) =>
                  setPassword(
                    e.target.value
                  )
                }
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100"
            >
              Login
            </button>

            <button
              type="button"
              className="btn btn-success w-100 mt-2"
              onClick={onRegister}
            >
              Register
            </button>

          </form>

        </div>
      </div>
    </div>
  );
};

export default Login;