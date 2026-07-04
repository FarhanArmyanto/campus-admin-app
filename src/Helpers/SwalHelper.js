import Swal from "sweetalert2";

export const confirmLogout = async () => {
  return await Swal.fire({
    title: "Logout?",
    text: "Yakin ingin keluar?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Ya",
    cancelButtonText: "Batal",
  });
};

export const confirmDelete = async () => {
  return await Swal.fire({
    title: "Hapus Data?",
    text: "Data yang dihapus tidak dapat dikembalikan",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Hapus",
    cancelButtonText: "Batal",
  });
};

export const confirmSave = async () => {
  return await Swal.fire({
    title: "Simpan Data?",
    text: "Pastikan data sudah benar",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Simpan",
    cancelButtonText: "Batal",
  });
};