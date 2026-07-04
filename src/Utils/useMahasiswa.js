import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import {
  getMahasiswa,
  createMahasiswa,
  updateMahasiswa,
  deleteMahasiswa,
} from "../Api/mahasiswaApi";

export const useMahasiswa = () => {
  const queryClient = useQueryClient();

  const mahasiswa = useQuery({
    queryKey: ["mahasiswa"],
    queryFn: async () => {
      const res = await getMahasiswa();
      return res.data;
    },
  });

  const tambahMahasiswa = useMutation({
    mutationFn: createMahasiswa,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mahasiswa"] });
    },
  });

  const editMahasiswa = useMutation({
    mutationFn: ({ id, data }) => updateMahasiswa(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mahasiswa"] });
    },
  });

  const hapusMahasiswa = useMutation({
    mutationFn: deleteMahasiswa,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mahasiswa"] });
    },
  });

  return {
    mahasiswa,
    tambahMahasiswa,
    editMahasiswa,
    hapusMahasiswa,
  };
};
