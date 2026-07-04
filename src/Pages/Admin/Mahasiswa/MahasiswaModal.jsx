import { useEffect, useState } from "react";
import { confirmSave } from "../../../Helpers/SwalHelper";

import {
  successToast,
  errorToast,
} from "../../../Helpers/ToastHelper";

const MahasiswaModal = ({
  isModalOpen,
  onClose,
  onSubmit,
  selectedMahasiswa,
}) => {
  const [form, setForm] = useState({
    nim: "",
    nama: "",
    prodi: "",
  });

  useEffect(() => {
    if (selectedMahasiswa) {
      setForm(selectedMahasiswa);
    } else {
      setForm({
        nim: "",
        nama: "",
        prodi: "",
      });
    }
  }, [selectedMahasiswa]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (
    !form.nim ||
    !form.nama ||
    !form.prodi
  ) {
    errorToast("Semua field wajib diisi");
    return;
  }

  const result = await confirmSave();

  if (result.isConfirmed) {
    onSubmit(form);

    successToast(
      selectedMahasiswa
        ? "Data berhasil diupdate"
        : "Data berhasil disimpan"
    );

    onClose();
  }
};

  if (!isModalOpen) return null;

  return (
    <div
      className="modal show d-block"
      style={{
        backgroundColor: "rgba(0,0,0,0.5)",
      }}
    >
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5>
              {selectedMahasiswa
                ? "Edit Mahasiswa"
                : "Tambah Mahasiswa"}
            </h5>

            <button
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">

              <div className="mb-3">
                <label>NIM</label>
                <input
                  type="text"
                  name="nim"
                  className="form-control"
                  value={form.nim}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label>Nama</label>
                <input
                  type="text"
                  name="nama"
                  className="form-control"
                  value={form.nama}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label>Program Studi</label>
                <input
                  type="text"
                  name="prodi"
                  className="form-control"
                  value={form.prodi}
                  onChange={handleChange}
                />
              </div>

            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Batal
              </button>

              <button
                type="submit"
                className="btn btn-primary"
              >
                Simpan
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
};

export default MahasiswaModal;