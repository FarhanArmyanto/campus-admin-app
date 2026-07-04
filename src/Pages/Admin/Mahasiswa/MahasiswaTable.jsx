import { confirmDelete } from "../../../Helpers/SwalHelper";

import {
  successToast,
  errorToast,
} from "../../../Helpers/ToastHelper";
import Pagination from "../../../Components/Pagination";

const MahasiswaTable = ({
  mahasiswa,
  openEditModal,
  onDelete,
  currentPage,
  totalPages,
  onPageChange,
  pageSize,
  onPageSizeChange,
}) => {

  const handleDelete = async (nim) => {
  const result = await confirmDelete();

  if (result.isConfirmed) {
    onDelete(nim);

    successToast(
      "Data mahasiswa berhasil dihapus"
    );
  }
};

  return (
    <>
      <table className="table table-bordered table-striped">
        <thead className="table-primary">
          <tr>
            <th>NIM</th>
            <th>Nama</th>
            <th>Program Studi</th>
            <th width="200">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {mahasiswa.map((item) => (
            <tr key={item.nim}>
              <td>{item.nim}</td>
              <td>{item.nama}</td>
              <td>{item.prodi}</td>

              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => openEditModal(item)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    handleDelete(item.nim)
                  }
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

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

export default MahasiswaTable;