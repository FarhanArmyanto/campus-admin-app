import { useMemo, useState } from "react";

import MataKuliahModal from "./MataKuliahModal";
import MataKuliahTable from "./MataKuliahTable";

import {
  confirmDelete,
  confirmSave,
} from "../../../Helpers/SwalHelper";

import {
  successToast,
  errorToast,
} from "../../../Helpers/ToastHelper";
import { useMatakuliah } from "../../../Utils/useMatakuliah";

const MataKuliah = () => {
  const [selectedMatkul,
    setSelectedMatkul] =
    useState(null);

  const [isModalOpen,
    setModalOpen] =
    useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [search, setSearch] = useState("");

  const {
    matakuliah,
    tambahMatakuliah,
    editMatakuliah,
    hapusMatakuliah,
  } = useMatakuliah();

  const filteredMatkul = useMemo(() => {
    const data = matakuliah?.data || [];
    const keyword = search.toLowerCase();

    return data.filter((item) => {
      return (
        item.kode?.toLowerCase().includes(keyword) ||
        item.nama?.toLowerCase().includes(keyword) ||
        item.sks?.toString().includes(keyword) ||
        item.semester?.toString().includes(keyword)
      );
    });
  }, [matakuliah?.data, search]);

  const paginatedMatkul = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredMatkul.slice(startIndex, startIndex + pageSize);
  }, [filteredMatkul, currentPage, pageSize]);

  const totalPages = Math.max(1, Math.ceil(filteredMatkul.length / pageSize));

  const openAddModal = () => {
    setSelectedMatkul(null);
    setModalOpen(true);
  };

  const openEditModal = (data) => {
    setSelectedMatkul(data);
    setModalOpen(true);
  };

  const handleSubmit = async (
    form
  ) => {
    const result =
      await confirmSave();

    if (!result.isConfirmed)
      return;

    try {
      if (selectedMatkul) {
        await editMatakuliah.mutateAsync({
          id: selectedMatkul.id,
          data: form,
        });

        successToast(
          "Mata kuliah berhasil diupdate"
        );
      } else {
        await tambahMatakuliah.mutateAsync(form);

        successToast(
          "Mata kuliah berhasil ditambah"
        );
      }

      setModalOpen(false);
    } catch {
      errorToast(
        "Gagal menyimpan data"
      );
    }
  };

  const handleDelete = async (
    id
  ) => {
    const result =
      await confirmDelete();

    if (!result.isConfirmed)
      return;

    try {
      await hapusMatakuliah.mutateAsync(id);

      successToast(
        "Mata kuliah berhasil dihapus"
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
          <h3>Data Mata Kuliah</h3>

          <button
            className="btn btn-success"
            onClick={openAddModal}
          >
            + Tambah Mata Kuliah
          </button>
        </div>

        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Cari mata kuliah..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <MataKuliahTable
          matkul={paginatedMatkul}
          openEditModal={
            openEditModal
          }
          onDelete={
            handleDelete
          }
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={(page) => setCurrentPage(page)}
          pageSize={pageSize}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(1);
          }}
        />

        <MataKuliahModal
          isModalOpen={
            isModalOpen
          }
          onClose={() =>
            setModalOpen(false)
          }
          onSubmit={
            handleSubmit
          }
          selectedMatkul={
            selectedMatkul
          }
        />

      </div>
    </div>
  );
};

export default MataKuliah;