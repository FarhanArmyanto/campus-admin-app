import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getDosen,
  storeDosen,
  updateDosen,
  deleteDosen,
} from "../Api/dosenApi";

export const useDosen = () => {
  const queryClient = useQueryClient();

  // GET
  const dosen = useQuery({
    queryKey: ["dosen"],
    queryFn: async () => {
      const res = await getDosen();
      return res.data;
    },
  });

  // CREATE
  const tambahDosen = useMutation({
    mutationFn: storeDosen,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["dosen"],
      });
    },
  });

  // UPDATE
  const editDosen = useMutation({
    mutationFn: ({ id, data }) =>
      updateDosen(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["dosen"],
      });
    },
  });

  // DELETE
  const hapusDosen = useMutation({
    mutationFn: deleteDosen,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["dosen"],
      });
    },
  });

  return {
    dosen,
    tambahDosen,
    editDosen,
    hapusDosen,
  };
};