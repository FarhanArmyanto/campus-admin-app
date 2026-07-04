import { useMemo, useState } from "react";

import DosenModal from "./DosenModal";
import DosenTable from "./DosenTable";

import {
  confirmDelete,
  confirmSave,
} from "../../../Helpers/SwalHelper";

import {
  successToast,
  errorToast,
} from "../../../Helpers/ToastHelper";
import { useDosen } from "../../../Utils/useDosen";

const Dosen = () => {
  const [selectedDosen, setSelectedDosen] =
    useState(null);

  const [isModalOpen, setModalOpen] =
    useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [search, setSearch] = useState("");

  const {
    dosen,
    tambahDosen,
    editDosen,
    hapusDosen,
  } = useDosen();

  const filteredDosen = useMemo(() => {
    const data = dosen?.data || [];
    const keyword = search.toLowerCase();

    return data.filter((item) => {
      return (
        item.nidn?.toLowerCase().includes(keyword) ||
        item.nama?.toLowerCase().includes(keyword) ||
        item.email?.toLowerCase().includes(keyword)
      );
    });
  }, [dosen?.data, search]);

  const paginatedDosen = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredDosen.slice(startIndex, startIndex + pageSize);
  }, [filteredDosen, currentPage, pageSize]);

  const totalPages = Math.max(1, Math.ceil(filteredDosen.length / pageSize));

  const openAddModal = () => {
    setSelectedDosen(null);
    setModalOpen(true);
  };

  const openEditModal = (data) => {
    setSelectedDosen(data);
    setModalOpen(true);
  };

  const handleSubmit = async (data) => {
    const result =
      await confirmSave();

    if (!result.isConfirmed) return;

    try {
      if (selectedDosen) {
        await editDosen.mutateAsync({
          id: selectedDosen.id,
          data,
        });

        successToast(
          "Dosen berhasil diupdate"
        );
      } else {
        await tambahDosen.mutateAsync(data);

        successToast(
          "Dosen berhasil ditambah"
        );
      }

      setModalOpen(false);
    } catch {
      errorToast(
        "Gagal menyimpan data"
      );
    }
  };

  const handleDelete = async (id) => {
    const result =
      await confirmDelete();

    if (!result.isConfirmed) return;

    try {
      await hapusDosen.mutateAsync(id);

      successToast(
        "Dosen berhasil dihapus"
      );
    } catch {
      errorToast(
        "Gagal menghapus data"
      );
    }
  };

  return (
    <div className="card shadow">
      <div className="card-body">

        <div className="d-flex justify-content-between mb-3">

          <h2 className="text-primary">
            Data Dosen
          </h2>

          <button
            className="btn btn-primary"
            onClick={openAddModal}
          >
            + Tambah Dosen
          </button>

        </div>

        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Cari dosen..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <DosenTable
          dosen={paginatedDosen}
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

        <DosenModal
          isModalOpen={isModalOpen}
          onClose={() =>
            setModalOpen(false)
          }
          onSubmit={handleSubmit}
          selectedDosen={selectedDosen}
        />

      </div>
    </div>
  );
};

export default Dosen;