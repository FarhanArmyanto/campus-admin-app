import {
  useState,
  useEffect,
} from "react";

const DosenModal = ({
  isModalOpen,
  onClose,
  onSubmit,
  selectedDosen,
}) => {
  const [form, setForm] = useState({
    nidn: "",
    nama: "",
    email: "",
    nohp: "",
  });

  useEffect(() => {
    if (selectedDosen) {
      setForm(selectedDosen);
    } else {
      setForm({
        nidn: "",
        nama: "",
        email: "",
        nohp: "",
      });
    }
  }, [selectedDosen]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.nidn ||
      !form.nama ||
      !form.email ||
      !form.nohp
    ) {
      alert(
        "Semua field wajib diisi"
      );

      return;
    }

    onSubmit(form);
    onClose();
  };

  if (!isModalOpen) return null;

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
              {selectedDosen
                ? "Edit Dosen"
                : "Tambah Dosen"}
            </h5>

            <button
              className="btn-close"
              onClick={onClose}
            />
          </div>

          <form
            onSubmit={handleSubmit}
          >
            <div className="modal-body">

              <input
                type="text"
                name="nidn"
                placeholder="NIDN"
                className="form-control mb-3"
                value={form.nidn}
                onChange={
                  handleChange
                }
              />

              <input
                type="text"
                name="nama"
                placeholder="Nama Dosen"
                className="form-control mb-3"
                value={form.nama}
                onChange={
                  handleChange
                }
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                className="form-control mb-3"
                value={form.email}
                onChange={
                  handleChange
                }
              />

              <input
                type="text"
                name="nohp"
                placeholder="No HP"
                className="form-control"
                value={form.nohp}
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

export default DosenModal;