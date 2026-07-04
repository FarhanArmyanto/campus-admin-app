import Pagination from "../../../Components/Pagination";

const UserTable = ({
  users,
  onEdit,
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
            <th>Nama</th>
            <th>Username</th>
            <th>Role</th>
            <th>Permission</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>

          {users.map((item) => (
            <tr key={item.id}>

              <td>
                {item.nama}
              </td>

              <td>
                {item.username}
              </td>

              <td>
                <span className="badge bg-success">
                  {item.role}
                </span>
              </td>

              <td>
                {item.permissions?.join(
                  ", "
                )}
              </td>

              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() =>
                    onEdit(item)
                  }
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() =>
                    onDelete(
                      item.id
                    )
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

export default UserTable;