import {
  useEffect,
  useState,
} from "react";

const MataKuliahModal = ({
  isModalOpen,
  onClose,
  onSubmit,
  selectedMatkul,
}) => {
  const [form, setForm] =
    useState({
      kode: "",
      nama: "",
      sks: "",
      semester: "",
    });

  useEffect(() => {
    if (selectedMatkul) {
      setForm(selectedMatkul);
    } else {
      setForm({
        kode: "",
        nama: "",
        sks: "",
        semester: "",
      });
    }
  }, [selectedMatkul]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit(form);
    onClose();
  };

  if (!isModalOpen)
    return null;

  return (
    <div
      className="modal show d-block"
      style={{
        background:
          "rgba(0,0,0,0.5)",
      }}
    >
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5>
              {selectedMatkul
                ? "Edit Mata Kuliah"
                : "Tambah Mata Kuliah"}
            </h5>

            <button
              className="btn-close"
              onClick={onClose}
            />
          </div>

          <form
            onSubmit={
              handleSubmit
            }
          >
            <div className="modal-body">

              <input
                type="text"
                name="kode"
                placeholder="Kode MK"
                className="form-control mb-2"
                value={form.kode}
                onChange={
                  handleChange
                }
              />

              <input
                type="text"
                name="nama"
                placeholder="Nama MK"
                className="form-control mb-2"
                value={form.nama}
                onChange={
                  handleChange
                }
              />

              <input
                type="number"
                name="sks"
                placeholder="SKS"
                className="form-control mb-2"
                value={form.sks}
                onChange={
                  handleChange
                }
              />

              <input
                type="number"
                name="semester"
                placeholder="Semester"
                className="form-control"
                value={form.semester}
                onChange={
                  handleChange
                }
              />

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

export default MataKuliahModal;