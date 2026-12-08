import "server-only";
import { createClient } from "@supabase/supabase-js";

export function db() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error("Supabase env vars are missing");
  return createClient(url, key, { auth: { persistSession: false } });
}

export type Wish = { id: string; name: string; message: string; created_at: string; approved?: boolean };

export async function approvedWishes(): Promise<Wish[]> {
  const { data, error } = await db()
    .from("wishes")
    .select("id,name,message,created_at")
    .eq("approved", true)
    .order("created_at", { ascending: false })
    .limit(60);
  if (error) {
    console.error("wishes fetch failed", error.message);
    return [];
  }
  return data ?? [];
}
