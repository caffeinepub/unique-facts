import { useMutation, useQuery } from "@tanstack/react-query";
import type { Fact } from "../backend.d";
import { useActor } from "./useActor";

export function useAllFacts() {
  const { actor, isFetching } = useActor();
  return useQuery<Fact[]>({
    queryKey: ["facts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllFacts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFactsByCategory(category: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Fact[]>({
    queryKey: ["facts", "category", category],
    queryFn: async () => {
      if (!actor) return [];
      if (category === "All") return actor.getAllFacts();
      return actor.getFactsByCategory(category);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFactOfTheDay() {
  const { actor, isFetching } = useActor();
  return useQuery<Fact | null>({
    queryKey: ["factOfTheDay"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getFactOfTheDay();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRandomFact() {
  const { actor } = useActor();
  return useMutation<Fact>({
    mutationFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getRandomFact();
    },
  });
}
