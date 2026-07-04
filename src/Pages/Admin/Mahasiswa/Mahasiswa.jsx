import { useMemo, useState } from "react";
import MahasiswaModal from "./MahasiswaModal";
import MahasiswaTable from "./MahasiswaTable";
import { useMahasiswa } from "../../../Utils/useMahasiswa";
import {
  confirmDelete,
  confirmSave,
} from "../../../Helpers/SwalHelper";
import {
  successToast,
  errorToast,
} from "../../../Helpers/ToastHelper";

const Mahasiswa = ({ onLogout }) => {
  const [selectedMahasiswa, setSelectedMahasiswa] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [search, setSearch] = useState("");

  const {
    mahasiswa,
    tambahMahasiswa,
    editMahasiswa,
    hapusMahasiswa,
  } = useMahasiswa();

  const filteredMahasiswa = useMemo(() => {
    const data = mahasiswa?.data || [];
    const keyword = search.toLowerCase();

    return data.filter((item) => {
      return (
        item.nim?.toLowerCase().includes(keyword) ||
        item.nama?.toLowerCase().includes(keyword) ||
        item.prodi?.toLowerCase().includes(keyword)
      );
    });
  }, [mahasiswa?.data, search]);

  const paginatedMahasiswa = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredMahasiswa.slice(startIndex, startIndex + pageSize);
  }, [filteredMahasiswa, currentPage, pageSize]);

  const totalPages = Math.max(1, Math.ceil(filteredMahasiswa.length / pageSize));

  const openAddModal = () => {
    setSelectedMahasiswa(null);
    setModalOpen(true);
  };

  const openEditModal = (data) => {
    setSelectedMahasiswa(data);
    setModalOpen(true);
  };

  const handleSubmit = async (data) => {
    const result = await confirmSave();

    if (!result.isConfirmed) return;

    try {
      if (selectedMahasiswa) {
        await editMahasiswa.mutateAsync({ id: selectedMahasiswa.id, data });
        successToast("Data mahasiswa berhasil diupdate");
      } else {
        await tambahMahasiswa.mutateAsync(data);
        successToast("Data mahasiswa berhasil ditambah");
      }

      setModalOpen(false);
    } catch {
      errorToast("Gagal menyimpan data mahasiswa");
    }
  };

  const handleDelete = async (id) => {
    const result = await confirmDelete();

    if (!result.isConfirmed) return;

    try {
      await hapusMahasiswa.mutateAsync(id);
      successToast("Data mahasiswa berhasil dihapus");
    } catch {
      errorToast("Gagal menghapus data mahasiswa");
    }
  };

  return (
    <div className="container mt-4">

      {/* Header */}
      <div className="card shadow-sm mb-3">
        <div className="card-body d-flex justify-content-between align-items-center">
          <div>
            <h3 className="mb-0 text-primary">
              Sistem Informasi Mahasiswa
            </h3>
            <small className="text-muted">
              Selamat datang, Admin
            </small>
          </div>

          
        </div>
      </div>

      {/* Statistik */}
      <div className="row mb-3">
        <div className="col-md-4">
          <div className="card bg-primary text-white shadow">
            <div className="card-body">
              <h5>Total Mahasiswa</h5>
              <h2>{mahasiswa?.data?.length || 0}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* Data Mahasiswa */}
      <div className="card shadow">
  <div className="card-body">

    <div className="d-flex justify-content-between align-items-center mb-4">
      <h2 className="text-primary">
        Data Mahasiswa
      </h2>

      <button
        className="btn btn-primary"
        onClick={openAddModal}
      >
        + Tambah Mahasiswa
      </button>
    </div>

          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Cari mahasiswa..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <MahasiswaTable
            mahasiswa={paginatedMahasiswa}
            openEditModal={openEditModal}
            onDelete={handleDelete}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
            pageSize={pageSize}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setCurrentPage(1);
            }}
          />

          <MahasiswaModal
            isModalOpen={isModalOpen}
            onClose={() => setModalOpen(false)}
            onSubmit={handleSubmit}
            selectedMahasiswa={selectedMahasiswa}
          />
        </div>
      </div>

    </div>
  );
};

export default Mahasiswa;