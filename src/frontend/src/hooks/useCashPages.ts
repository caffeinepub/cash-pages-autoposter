import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { CashPageView, LinkId } from '../backend';

export function useCashPages() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  const cashPagesQuery = useQuery<CashPageView[]>({
    queryKey: ['cashPages'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCashPages();
    },
    enabled: !!actor,
  });

  const addCashPage = useMutation({
    mutationFn: async ({
      url,
      pageLabel,
      weight,
    }: {
      url: string;
      pageLabel: string;
      weight: bigint;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addCashPage(url, pageLabel, weight);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cashPages'] });
    },
  });

  const updatePageLabel = useMutation({
    mutationFn: async ({ id, newPageLabel }: { id: LinkId; newPageLabel: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.updatePageLabel(id, newPageLabel);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cashPages'] });
    },
  });

  const updateWeight = useMutation({
    mutationFn: async ({ id, newWeight }: { id: LinkId; newWeight: bigint }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.updateWeight(id, newWeight);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cashPages'] });
    },
  });

  const incrementSuccess = useMutation({
    mutationFn: async (id: LinkId) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.incrementSuccessCount(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cashPages'] });
    },
  });

  const deleteCashPage = useMutation({
    mutationFn: async (id: LinkId) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.deleteCashPage(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cashPages'] });
    },
  });

  return {
    cashPages: cashPagesQuery.data || [],
    isLoading: cashPagesQuery.isLoading,
    addCashPage,
    updatePageLabel,
    updateWeight,
    incrementSuccess,
    deleteCashPage,
  };
}
