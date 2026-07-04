import Pagination from "../../../Components/Pagination";

const MataKuliahTable = ({
  matkul,
  openEditModal,
  onDelete,
  currentPage,
  totalPages,
  onPageChange,
  pageSize,
  onPageSizeChange,
}) => {
  return (
    <>
      <table className="table table-bordered">

        <thead className="table-primary">
          <tr>
            <th>Kode</th>
            <th>Nama MK</th>
            <th>SKS</th>
            <th>Semester</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>

          {matkul.map((item) => (
            <tr key={item.id}>
              <td>{item.kode}</td>
              <td>{item.nama}</td>
              <td>{item.sks}</td>
              <td>{item.semester}</td>

              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() =>
                    openEditModal(
                      item
                    )
                  }
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    onDelete(item.id)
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

export default MataKuliahTable;