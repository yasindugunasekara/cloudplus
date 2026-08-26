"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchServers, addServer, deleteServer, fetchServerMetrics } from "@/lib/api";

export function useServers() {
  return useQuery({
    queryKey: ["servers"],
    queryFn: fetchServers,
  });
}

export function useServerMetrics(serverId) {
  return useQuery({
    queryKey: ["server-metrics", serverId],
    queryFn: () => fetchServerMetrics(serverId),
    enabled: !!serverId,
    refetchInterval: 30 * 1000, // Refetch every 30s for live metrics
  });
}

export function useAddServer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addServer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["servers"] });
    },
  });
}

export function useDeleteServer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteServer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["servers"] });
    },
  });
}
