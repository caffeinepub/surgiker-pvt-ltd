import { useMutation, useQuery } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useCompanyStats() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["companyStats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCompanyStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitInquiry() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      phone: string;
      country: string;
      message: string;
      productInterest: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitInquiry(
        data.name,
        data.email,
        data.phone,
        data.country,
        data.message,
        data.productInterest,
      );
    },
  });
}

export function useRequestCatalogue() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      company: string;
      phone: string;
      country: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.requestCatalogue(
        data.name,
        data.email,
        data.company,
        data.phone,
        data.country,
      );
    },
  });
}
