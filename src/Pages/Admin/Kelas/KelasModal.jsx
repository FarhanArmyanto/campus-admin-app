import { useEffect, useState } from "react";

const KelasModal = ({
  isModalOpen,
  onClose,
  onSubmit,
  selectedKelas,
  matakuliahList = [],
  dosenList = [],
  mahasiswaList = [],
}) => {
  const [form, setForm] = useState({
    kode: "",
    nama: "",
    jurusan: "",
    matakuliahId: "",
    dosenId: "",
    mahasiswaIds: [],
  });

  useEffect(() => {
    if (selectedKelas) {
      setForm({
        kode: selectedKelas.kode || "",
        nama: selectedKelas.nama || "",
        jurusan: selectedKelas.jurusan || "",
        matakuliahId: selectedKelas.matakuliahId || "",
        dosenId: selectedKelas.dosenId || "",
        mahasiswaIds: Array.isArray(selectedKelas.mahasiswaIds) ? selectedKelas.mahasiswaIds : [],
      });
    } else {
      setForm({
        kode: "",
        nama: "",
        jurusan: "",
        matakuliahId: "",
        dosenId: "",
        mahasiswaIds: [],
      });
    }
  }, [selectedKelas]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleMahasiswaToggle = (id) => {
    setForm((prev) => ({
      ...prev,
      mahasiswaIds: prev.mahasiswaIds.includes(id)
        ? prev.mahasiswaIds.filter((item) => item !== id)
        : [...prev.mahasiswaIds, id],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  if (!isModalOpen) return null;

  return (
    <div className="modal show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5>{selectedKelas ? "Edit Kelas" : "Tambah Kelas"}</h5>
            <button type="button" className="btn-close" onClick={onClose} />
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Kode Kelas</label>
                  <input
                    type="text"
                    name="kode"
                    placeholder="Kode Kelas"
                    className="form-control"
                    value={form.kode}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Nama Kelas</label>
                  <input
                    type="text"
                    name="nama"
                    placeholder="Nama Kelas"
                    className="form-control"
                    value={form.nama}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-12">
                  <label className="form-label">Jurusan</label>
                  <input
                    type="text"
                    name="jurusan"
                    placeholder="Jurusan"
                    className="form-control"
                    value={form.jurusan}
                    onChange={handleChange}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Mata Kuliah</label>
                  <select
                    name="matakuliahId"
                    className="form-select"
                    value={form.matakuliahId}
                    onChange={handleChange}
                  >
                    <option value="">Pilih Mata Kuliah</option>
                    {matakuliahList.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.kode} - {item.nama} ({item.sks} SKS)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label">Dosen Pengampu</label>
                  <select name="dosenId" className="form-select" value={form.dosenId} onChange={handleChange}>
                    <option value="">Pilih Dosen</option>
                    {dosenList.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.nama} ({item.maxSks || 12} SKS max)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-12">
                  <label className="form-label">Mahasiswa yang Mengikuti</label>
                  <div className="border rounded p-3" style={{ maxHeight: "220px", overflowY: "auto" }}>
                    {mahasiswaList.length === 0 ? (
                      <p className="text-muted mb-0">Belum ada data mahasiswa.</p>
                    ) : (
                      mahasiswaList.map((item) => {
                        const isChecked = form.mahasiswaIds.includes(item.id);
                        return (
                          <div key={item.id} className="form-check mb-2">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => handleMahasiswaToggle(item.id)}
                            />
                            <label className="form-check-label">
                              {item.nama} - {item.maxSks || 24} SKS max
                            </label>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Batal
              </button>
              <button type="submit" className="btn btn-primary">
                Simpan
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default KelasModal;
