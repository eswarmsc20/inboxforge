export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
  return (
    Boolean(url && anon) &&
    !url.includes("YOUR_PROJECT_REF") &&
    !anon.includes("PASTE_YOUR_") &&
    !anon.includes("YOUR_SUPABASE_")
  );
}
