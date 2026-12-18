import { useQuery } from "@tanstack/react-query";
import { getArtisans } from "../services/artisanService";

export function useGetArtisans() {
  const {
    data: artisans,
    isPending,
    error,
  } = useQuery({
    queryKey: ["artisans"],
    queryFn: getArtisans,
  });

  return { artisans, isPending, error };
}
