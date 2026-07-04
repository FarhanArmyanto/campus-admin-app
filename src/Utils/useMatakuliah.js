import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getMatakuliah,
  createMatakuliah,
  updateMatakuliah,
  deleteMatakuliah,
} from "../Api/matakuliahApi";

export const useMatakuliah = () => {
  const queryClient = useQueryClient();

  // GET
  const matakuliah = useQuery({
    queryKey: ["matakuliah"],
    queryFn: async () => {
      const res = await getMatakuliah();
      return res.data;
    },
  });

  // CREATE
  const tambahMatakuliah = useMutation({
    mutationFn: createMatakuliah,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["matakuliah"],
      });
    },
  });

  // UPDATE
  const editMatakuliah = useMutation({
    mutationFn: ({ id, data }) =>
      updateMatakuliah(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["matakuliah"],
      });
    },
  });

  // DELETE
  const hapusMatakuliah = useMutation({
    mutationFn: deleteMatakuliah,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["matakuliah"],
      });
    },
  });

  return {
    matakuliah,
    tambahMatakuliah,
    editMatakuliah,
    hapusMatakuliah,
  };
};