import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

interface CustomSource {
  id: string;
  userId: string;
  name: string;
  createdAt: string;
}

export function useCustomSources() {
  return useQuery<CustomSource[]>({
    queryKey: ["custom-sources"],
    queryFn: async () => {
      const res = await fetch("/api/sources");
      if (!res.ok) throw new Error("Failed to fetch sources");
      return res.json();
    },
  });
}

export function useCreateCustomSource() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (name: string) => {
      const res = await fetch("/api/sources", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Failed to create source");
      }
      return res.json();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["custom-sources"] });
    },
  });
}

export function useDeleteCustomSource() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/sources?id=${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete source");
      return res.json();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["custom-sources"] });
    },
  });
}
