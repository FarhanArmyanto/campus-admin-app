import { useState } from "react";

import { registerUser } from "../../Api/authApi";

import Swal from "sweetalert2";

import {
  successToast,
  errorToast,
} from "../../Helpers/ToastHelper";

const Register = ({
  onBackToLogin,
}) => {
  const [form, setForm] = useState({
    nama: "",
    username: "",
    password: "",
    role: "admin",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await registerUser(form);

      await Swal.fire({
        icon: "success",
        title: "Registrasi Berhasil",
        text: "Silahkan login",
      });

      successToast(
        "User berhasil didaftarkan"
      );

      onBackToLogin();
    } catch {
      errorToast(
        "Registrasi gagal"
      );
    }
  };

  return (
    <div className="container mt-5">

      <div className="card shadow">

        <div className="card-body">

          <h2 className="mb-4">
            Registrasi User
          </h2>

          <form
            onSubmit={
              handleSubmit
            }
          >

            <div className="mb-3">
              <label>Nama</label>

              <input
                type="text"
                name="nama"
                className="form-control"
                value={form.nama}
                onChange={
                  handleChange
                }
              />
            </div>

            <div className="mb-3">
              <label>Username</label>

              <input
                type="text"
                name="username"
                className="form-control"
                value={form.username}
                onChange={
                  handleChange
                }
              />
            </div>

            <div className="mb-3">
              <label>Password</label>

              <input
                type="password"
                name="password"
                className="form-control"
                value={form.password}
                onChange={
                  handleChange
                }
              />
            </div>

            <button
              type="submit"
              className="btn btn-success me-2"
            >
              Register
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={
                onBackToLogin
              }
            >
              Kembali
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default Register;