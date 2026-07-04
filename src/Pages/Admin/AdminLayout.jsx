import React from "react";
import { confirmLogout } from "../../Helpers/SwalHelper";

const AdminLayout = ({
  children,
  onLogout,
  page,
  setPage,
  user,
}) => {
  const title =
    page === "dashboard"
      ? "Dashboard Admin"
      : page === "mahasiswa"
      ? "Data Mahasiswa"
      : page === "dosen"
      ? "Data Dosen"
      : page === "matakuliah"
      ? "Data Mata Kuliah"
      : page === "kelas"
      ? "Data Kelas"
      : page === "users"
      ? "Manajemen User"
      : "Dashboard";

  const handleLogoutClick = async () => {
    const result = await confirmLogout();

    if (result.isConfirmed) {
      onLogout();
    }
  };

  return (
    <div className="d-flex">

      {/* Sidebar */}
      <div
        className="bg-primary text-white"
        style={{
          width: "250px",
          minHeight: "100vh",
        }}
      >
        <h3 className="p-3 border-bottom">
          Kampus App
        </h3>

        <ul className="nav flex-column p-2">

          {user?.permissions?.includes(
            "dashboard"
          ) && (
            <li className="nav-item">
              <button
                className={`btn w-100 text-start ${
                  page === "dashboard"
                    ? "btn-light text-primary"
                    : "text-white"
                }`}
                onClick={() =>
                  setPage("dashboard")
                }
              >
                Dashboard
              </button>
            </li>
          )}

          {user?.permissions?.includes(
            "mahasiswa"
          ) && (
            <li className="nav-item mt-1">
              <button
                className={`btn w-100 text-start ${
                  page === "mahasiswa"
                    ? "btn-light text-primary"
                    : "text-white"
                }`}
                onClick={() =>
                  setPage("mahasiswa")
                }
              >
                Mahasiswa
              </button>
            </li>
          )}

          {user?.permissions?.includes(
            "dosen"
          ) && (
            <li className="nav-item mt-1">
              <button
                className={`btn w-100 text-start ${
                  page === "dosen"
                    ? "btn-light text-primary"
                    : "text-white"
                }`}
                onClick={() =>
                  setPage("dosen")
                }
              >
                Dosen
              </button>
            </li>
          )}

          {user?.permissions?.includes(
            "matakuliah"
          ) && (
            <li className="nav-item mt-1">
              <button
                className={`btn w-100 text-start ${
                  page === "matakuliah"
                    ? "btn-light text-primary"
                    : "text-white"
                }`}
                onClick={() =>
                  setPage("matakuliah")
                }
              >
                Mata Kuliah
              </button>
            </li>
          )}

          {user?.permissions?.includes(
            "matakuliah"
          ) && (
            <li className="nav-item mt-1">
              <button
                className={`btn w-100 text-start ${
                  page === "kelas"
                    ? "btn-light text-primary"
                    : "text-white"
                }`}
                onClick={() =>
                  setPage("kelas")
                }
              >
                Kelas
              </button>
            </li>
          )}

          {user?.permissions?.includes(
            "users"
          ) && (
            <li className="nav-item mt-1">
              <button
                className={`btn w-100 text-start ${
                  page === "users"
                    ? "btn-light text-primary"
                    : "text-white"
                }`}
                onClick={() =>
                  setPage("users")
                }
              >
                User Management
              </button>
            </li>
          )}

        </ul>
      </div>

      {/* Content */}
      <div className="flex-grow-1">

        {/* Header */}
        <div className="bg-white shadow-sm p-3 d-flex justify-content-between align-items-center">

          <h5 className="mb-0">
            {title}
          </h5>

          <div>
            Login sebagai :

            <strong className="ms-1">
              {user?.username}
            </strong>

            <span
              className={`badge ms-2 ${
                user?.role === "admin"
                  ? "bg-success"
                  : "bg-warning text-dark"
              }`}
            >
              {user?.role?.toUpperCase()}
            </span>

            <button
              className="btn btn-danger btn-sm ms-3"
              onClick={
                handleLogoutClick
              }
            >
              Logout
            </button>
          </div>

        </div>

        {/* Main */}
        <div className="p-4 bg-light">
          {children}
        </div>

      </div>

    </div>
  );
};

export default AdminLayout;