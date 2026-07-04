import Pagination from "../../../Components/Pagination";

const DosenTable = ({
  dosen,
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
      <table className="table table-bordered table-striped">

        <thead className="table-primary">
          <tr>
            <th>NIDN</th>
            <th>Nama</th>
            <th>Email</th>
            <th>No HP</th>
            <th width="200">
              Aksi
            </th>
          </tr>
        </thead>

        <tbody>

          {dosen.map((item) => (
            <tr key={item.id}>
              <td>{item.nidn}</td>
              <td>{item.nama}</td>
              <td>{item.email}</td>
              <td>{item.nohp}</td>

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

export default DosenTable;