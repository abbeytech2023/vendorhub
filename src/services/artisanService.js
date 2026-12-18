import supabase from "../lib/supabaseClients";
export async function getArtisans() {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("role", "artisan")
    .neq("category", "real-estate");

  if (error) {
    console.error(error);
    throw new Error("Failed to fetch artisans");
  }

  return data;
}
