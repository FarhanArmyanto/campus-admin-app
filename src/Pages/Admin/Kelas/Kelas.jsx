import { useMemo, useState } from "react";
import KelasModal from "./KelasModal";
import KelasTable from "./KelasTable";
import { useKelas } from "../../../Utils/useKelas";
import { useMahasiswa } from "../../../Utils/useMahasiswa";
import { useDosen } from "../../../Utils/useDosen";
import { useMatakuliah } from "../../../Utils/useMatakuliah";
import { confirmDelete, confirmSave } from "../../../Helpers/SwalHelper";
import { successToast, errorToast } from "../../../Helpers/ToastHelper";

const Kelas = () => {
  const [selectedKelas, setSelectedKelas] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [search, setSearch] = useState("");

  const { kelas, tambahKelas, editKelas, hapusKelas } = useKelas();
  const { mahasiswa: mahasiswaQuery } = useMahasiswa();
  const { dosen: dosenQuery } = useDosen();
  const { matakuliah: matakuliahQuery } = useMatakuliah();

  const kelasData = kelas?.data || [];
  const mahasiswaList = mahasiswaQuery?.data || [];
  const dosenList = dosenQuery?.data || [];
  const matakuliahList = matakuliahQuery?.data || [];

  const filteredKelas = useMemo(() => {
    const keyword = search.toLowerCase();

    return kelasData.filter((item) => {
      const selectedMatakuliah = matakuliahList.find((course) => course.id === item.matakuliahId);
      const selectedDosen = dosenList.find((teacher) => teacher.id === item.dosenId);
      const selectedMahasiswa = (item.mahasiswaIds || [])
        .map((studentId) => mahasiswaList.find((student) => student.id === studentId))
        .filter(Boolean);

      const haystack = [
        item.kode,
        item.nama,
        item.jurusan,
        selectedMatakuliah?.nama,
        selectedMatakuliah?.kode,
        selectedDosen?.nama,
        ...selectedMahasiswa.map((student) => student.nama),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(keyword);
    });
  }, [kelasData, search, matakuliahList, dosenList, mahasiswaList]);

  const paginatedKelas = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredKelas.slice(startIndex, startIndex + pageSize);
  }, [filteredKelas, currentPage, pageSize]);

  const totalPages = Math.max(1, Math.ceil(filteredKelas.length / pageSize));

  const openAddModal = () => {
    setSelectedKelas(null);
    setModalOpen(true);
  };

  const openEditModal = (data) => {
    setSelectedKelas(data);
    setModalOpen(true);
  };

  const validateAssignment = (data) => {
    if (!data.kode || !data.nama || !data.jurusan || !data.matakuliahId || !data.dosenId || data.mahasiswaIds.length === 0) {
      return "Lengkapi semua data kelas, mata kuliah, dosen, dan mahasiswa.";
    }

    const selectedCourse = matakuliahList.find((item) => item.id === data.matakuliahId);
    if (!selectedCourse) {
      return "Mata kuliah yang dipilih tidak ditemukan.";
    }

    const existingCourseAssignment = kelasData.find(
      (item) => item.id !== selectedKelas?.id && item.matakuliahId === data.matakuliahId
    );

    if (existingCourseAssignment && existingCourseAssignment.dosenId !== data.dosenId) {
      return "Mata kuliah ini sudah ditugaskan ke dosen lain.";
    }

    const selectedDosen = dosenList.find((item) => item.id === data.dosenId);
    const currentDosenSks = kelasData
      .filter((item) => item.id !== selectedKelas?.id && item.dosenId === data.dosenId)
      .reduce((total, item) => {
        const course = matakuliahList.find((subject) => subject.id === item.matakuliahId);
        return total + (course?.sks || 0);
      }, 0);

    if (selectedDosen && currentDosenSks + selectedCourse.sks > Number(selectedDosen.maxSks || 12)) {
      return `${selectedDosen.nama} melebihi batas ${selectedDosen.maxSks || 12} SKS.`;
    }

    for (const studentId of data.mahasiswaIds) {
      const student = mahasiswaList.find((item) => item.id === studentId);
      if (!student) continue;

      const currentStudentSks = kelasData
        .filter((item) => item.id !== selectedKelas?.id && (item.mahasiswaIds || []).includes(studentId))
        .reduce((total, item) => {
          const course = matakuliahList.find((subject) => subject.id === item.matakuliahId);
          return total + (course?.sks || 0);
        }, 0);

      if (currentStudentSks + selectedCourse.sks > Number(student.maxSks || 24)) {
        return `${student.nama} melebihi batas ${student.maxSks || 24} SKS.`;
      }
    }

    return null;
  };

  const handleSubmit = async (data) => {
    const result = await confirmSave();

    if (!result.isConfirmed) return;

    const validationMessage = validateAssignment(data);
    if (validationMessage) {
      errorToast(validationMessage);
      return;
    }

    try {
      if (selectedKelas) {
        await editKelas.mutateAsync({ id: selectedKelas.id, data });
        successToast("Data kelas berhasil diupdate");
      } else {
        await tambahKelas.mutateAsync(data);
        successToast("Data kelas berhasil ditambah");
      }

      setModalOpen(false);
      setSelectedKelas(null);
    } catch {
      errorToast("Gagal menyimpan data kelas");
    }
  };

  const handleDelete = async (id) => {
    const result = await confirmDelete();

    if (!result.isConfirmed) return;

    try {
      await hapusKelas.mutateAsync(id);
      successToast("Data kelas berhasil dihapus");
    } catch {
      errorToast("Gagal menghapus data kelas");
    }
  };

  return (
    <div className="card shadow">
      <div className="card-body">
        <div className="d-flex justify-content-between mb-3">
          <h2 className="text-primary">Data Kelas</h2>
          <button className="btn btn-primary" onClick={openAddModal}>
            + Tambah Kelas
          </button>
        </div>

        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Cari kelas..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        {kelas?.isLoading ? (
          <div className="text-muted">Memuat data kelas...</div>
        ) : (
          <KelasTable
            kelas={paginatedKelas}
            openEditModal={openEditModal}
            onDelete={handleDelete}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
            pageSize={pageSize}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setCurrentPage(1);
            }}
            matakuliahList={matakuliahList}
            dosenList={dosenList}
            mahasiswaList={mahasiswaList}
          />
        )}

        <KelasModal
          isModalOpen={isModalOpen}
          onClose={() => {
            setModalOpen(false);
            setSelectedKelas(null);
          }}
          onSubmit={handleSubmit}
          selectedKelas={selectedKelas}
          matakuliahList={matakuliahList}
          dosenList={dosenList}
          mahasiswaList={mahasiswaList}
        />
      </div>
    </div>
  );
};

export default Kelas;
