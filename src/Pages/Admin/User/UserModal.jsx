import {
  useState,
  useEffect,
} from "react";

const UserModal = ({
  isModalOpen,
  onClose,
  onSubmit,
  selectedUser,
}) => {

  const [form, setForm] =
    useState({
      nama: "",
      username: "",
      password: "",
      role: "operator",
      permissions: [],
    });

  useEffect(() => {

    if (
      selectedUser
    ) {
      setForm(
        selectedUser
      );
    }

  }, [selectedUser]);

  const rolePermissions = {
    admin: [
      "dashboard",
      "mahasiswa",
      "dosen",
      "matakuliah",
      "users",
    ],

    operator: [
      "dashboard",
      "mahasiswa",
      "matakuliah",
    ],

    staff: [
      "dashboard",
      "mahasiswa",
    ],
  };

  const handleRole =
    (e) => {

      const role =
        e.target.value;

      setForm({
        ...form,
        role,
        permissions:
          rolePermissions[
            role
          ],
      });
    };

  const handleSubmit =
    (e) => {

      e.preventDefault();

      onSubmit(form);

      onClose();
    };

  if (
    !isModalOpen
  )
    return null;

  return (
    <div
      className="modal show d-block"
      style={{
        background:
          "rgba(0,0,0,.5)",
      }}
    >
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5>
              User
            </h5>
          </div>

          <form
            onSubmit={
              handleSubmit
            }
          >

            <div className="modal-body">

              <input
                className="form-control mb-2"
                placeholder="Nama"
                value={
                  form.nama
                }
                onChange={(
                  e
                ) =>
                  setForm({
                    ...form,
                    nama:
                      e
                        .target
                        .value,
                  })
                }
              />

              <input
                className="form-control mb-2"
                placeholder="Username"
                value={
                  form.username
                }
                onChange={(
                  e
                ) =>
                  setForm({
                    ...form,
                    username:
                      e
                        .target
                        .value,
                  })
                }
              />

              <input
                className="form-control mb-2"
                placeholder="Password"
                value={
                  form.password
                }
                onChange={(
                  e
                ) =>
                  setForm({
                    ...form,
                    password:
                      e
                        .target
                        .value,
                  })
                }
              />

              <select
                className="form-select"
                value={
                  form.role
                }
                onChange={
                  handleRole
                }
              >
                <option value="admin">
                  Admin
                </option>

                <option value="operator">
                  Operator
                </option>

                <option value="staff">
                  Staff
                </option>
              </select>

            </div>

            <div className="modal-footer">

              <button
                type="button"
                className="btn btn-secondary"
                onClick={
                  onClose
                }
              >
                Batal
              </button>

              <button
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

export default UserModal;