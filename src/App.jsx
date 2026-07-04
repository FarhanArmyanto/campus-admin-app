import { useState } from "react";

import Login from "./Pages/Login/Login";
import Register from "./Pages/Register/Register";

import AdminLayout from "./Pages/Admin/AdminLayout";

import Dashboard from "./Pages/Admin/Dashboard/Dashboard";
import Mahasiswa from "./Pages/Admin/Mahasiswa/Mahasiswa";
import Dosen from "./Pages/Admin/Dosen/Dosen";
import MataKuliah from "./Pages/Admin/MataKuliah/MataKuliah";
import Kelas from "./Pages/Admin/Kelas/Kelas";
import User from "./Pages/Admin/User/User";

function App() {
  const [isLogin, setIsLogin] =
    useState(false);

  const [currentPage, setCurrentPage] =
    useState("dashboard");

  const [showRegister,
    setShowRegister] =
    useState(false);

  const [user, setUser] =
    useState(null);

  if (!isLogin) {

    if (showRegister) {
      return (
        <Register
          onBackToLogin={() =>
            setShowRegister(false)
          }
        />
      );
    }

    return (
      <Login
        onLogin={(userData) => {
          setUser(userData);
          setIsLogin(true);
        }}
        onRegister={() =>
          setShowRegister(true)
        }
      />
    );
  }

  return (
    <AdminLayout
      user={user}
      page={currentPage}
      setPage={setCurrentPage}
      onLogout={() => {
        setIsLogin(false);
        setUser(null);
      }}
    >

      {currentPage === "dashboard" &&
        <Dashboard />}

      {currentPage === "mahasiswa" &&
        <Mahasiswa />}

      {currentPage === "dosen" &&
        <Dosen />}

      {currentPage === "matakuliah" &&
        <MataKuliah />}

      {currentPage === "kelas" &&
        <Kelas />}

      {currentPage === "users" &&
        <User />}

    </AdminLayout>
  );
}

export default App;