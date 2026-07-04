import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import {
  getKelas,
  createKelas,
  updateKelas,
  deleteKelas,
} from "../Api/kelasApi";

export const useKelas = () => {
  const queryClient = useQueryClient();

  const kelas = useQuery({
    queryKey: ["kelas"],
    queryFn: async () => {
      const res = await getKelas();
      return res.data;
    },
  });

  const tambahKelas = useMutation({
    mutationFn: createKelas,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["kelas"] });
    },
  });

  const editKelas = useMutation({
    mutationFn: ({ id, data }) => updateKelas(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["kelas"] });
    },
  });

  const hapusKelas = useMutation({
    mutationFn: deleteKelas,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["kelas"] });
    },
  });

  return {
    kelas,
    tambahKelas,
    editKelas,
    hapusKelas,
  };
};
