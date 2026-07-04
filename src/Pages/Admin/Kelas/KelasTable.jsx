import Pagination from "../../../Components/Pagination";

const KelasTable = ({
  kelas,
  openEditModal,
  onDelete,
  currentPage,
  totalPages,
  onPageChange,
  pageSize,
  onPageSizeChange,
  matakuliahList = [],
  dosenList = [],
  mahasiswaList = [],
}) => {
  const matakuliahMap = Object.fromEntries(matakuliahList.map((item) => [item.id, item]));
  const dosenMap = Object.fromEntries(dosenList.map((item) => [item.id, item]));
  const mahasiswaMap = Object.fromEntries(mahasiswaList.map((item) => [item.id, item]));

  return (
    <>
      <div className="table-responsive">
        <table className="table table-bordered table-striped align-middle">
          <thead className="table-primary">
            <tr>
              <th>Kode</th>
              <th>Nama</th>
              <th>Jurusan</th>
              <th>Mata Kuliah</th>
              <th>Dosen</th>
              <th>Mahasiswa</th>
              <th>Total SKS</th>
              <th width="200">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {kelas.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center text-muted">
                  Belum ada data kelas.
                </td>
              </tr>
            ) : (
              kelas.map((item) => {
                const selectedMatakuliah = matakuliahMap[item.matakuliahId];
                const selectedDosen = dosenMap[item.dosenId];
                const selectedMahasiswa = (item.mahasiswaIds || [])
                  .map((id) => mahasiswaMap[id])
                  .filter(Boolean);

                return (
                  <tr key={item.id}>
                    <td>{item.kode}</td>
                    <td>{item.nama}</td>
                    <td>{item.jurusan}</td>
                    <td>
                      {selectedMatakuliah ? `${selectedMatakuliah.kode} - ${selectedMatakuliah.nama}` : "-"}
                    </td>
                    <td>{selectedDosen ? selectedDosen.nama : "-"}</td>
                    <td>
                      {selectedMahasiswa.length > 0 ? (
                        <ul className="mb-0 ps-3">
                          {selectedMahasiswa.map((mahasiswa) => (
                            <li key={mahasiswa.id}>{mahasiswa.nama}</li>
                          ))}
                        </ul>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td>{selectedMatakuliah?.sks || 0} SKS</td>
                    <td>
                      <button className="btn btn-warning btn-sm me-2" onClick={() => openEditModal(item)}>
                        Edit
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => onDelete(item.id)}>
                        Hapus
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
        pageSize={pageSize}
        onPageSizeChange={onPageSizeChange}
      />
    </>
  );
};

export default KelasTable;
