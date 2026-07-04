import {
  useEffect,
  useMemo,
  useState,
} from "react";

import UserTable from "./UserTable";
import UserModal from "./UserModal";

import {
  getUsers,
  storeUser,
  updateUser,
  deleteUser,
} from "../../../Api/userApi";

import {
  successToast,
  errorToast,
} from "../../../Helpers/ToastHelper";

import {
  confirmDelete,
} from "../../../Helpers/SwalHelper";

const User = () => {
  const [users, setUsers] =
    useState([]);

  const [isModalOpen,
    setModalOpen] =
    useState(false);

  const [selectedUser,
    setSelectedUser] =
    useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [search, setSearch] = useState("");

  const fetchUsers =
    async () => {
      const data =
        await getUsers();

      setUsers(data);
    };

  const filteredUsers = useMemo(() => {
    const keyword = search.toLowerCase();

    return users.filter((item) => {
      return (
        item.nama?.toLowerCase().includes(keyword) ||
        item.username?.toLowerCase().includes(keyword) ||
        item.role?.toLowerCase().includes(keyword) ||
        item.permissions?.join(" ").toLowerCase().includes(keyword)
      );
    });
  }, [users, search]);

  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredUsers.slice(startIndex, startIndex + pageSize);
  }, [filteredUsers, currentPage, pageSize]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize));

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit =
    async (data) => {
      try {

        if (selectedUser) {
          await updateUser(
            selectedUser.id,
            data
          );

          successToast(
            "User berhasil diupdate"
          );
        } else {
          await storeUser(data);

          successToast(
            "User berhasil ditambah"
          );
        }

        fetchUsers();

      } catch {
        errorToast(
          "Gagal menyimpan data"
        );
      }
    };

  const handleDelete =
    async (id) => {

      const result =
        await confirmDelete();

      if (
        result.isConfirmed
      ) {
        await deleteUser(id);

        successToast(
          "User berhasil dihapus"
        );

        fetchUsers();
      }
    };

  return (
    <>
      <div className="card shadow">
        <div className="card-body">

          <div className="d-flex justify-content-between mb-3">

            <h3>
              User Management
            </h3>

            <button
              className="btn btn-primary"
              onClick={() => {
                setSelectedUser(
                  null
                );

                setModalOpen(
                  true
                );
              }}
            >
              + Tambah User
            </button>

          </div>

          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Cari user..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <UserTable
            users={paginatedUsers}
            onEdit={(user) => {
              setSelectedUser(
                user
              );

              setModalOpen(
                true
              );
            }}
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

        </div>
      </div>

      <UserModal
        isModalOpen={
          isModalOpen
        }
        onClose={() =>
          setModalOpen(false)
        }
        onSubmit={
          handleSubmit
        }
        selectedUser={
          selectedUser
        }
      />
    </>
  );
};

export default User;