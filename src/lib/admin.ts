import "server-only";
import { createHash, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { db } from "./supabase";

const COOKIE = "rr_admin";

function secret() {
  const s = process.env.ADMIN_SECRET;
  if (!s) throw new Error("ADMIN_SECRET is not set");
  return s;
}
function token() {
  return createHash("sha256").update(`${secret()}:rr-admin-session`).digest("hex");
}

export function passcodeMatches(input: string) {
  const a = createHash("sha256").update(input).digest();
  const b = createHash("sha256").update(secret()).digest();
  return timingSafeEqual(a, b);
}

export async function isAdmin() {
  const c = (await cookies()).get(COOKIE)?.value;
  return !!c && c.length === token().length && timingSafeEqual(Buffer.from(c), Buffer.from(token()));
}

export async function startSession() {
  (await cookies()).set(COOKIE, token(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export type AdminRsvp = {
  id: string;
  full_name: string;
  phone: string;
  party_size: number;
  side: "groom" | "bride";
  message: string | null;
  created_at: string;
  updated_at: string;
  responses: Record<string, "yes" | "no" | "maybe">;
};
export type AdminWish = { id: string; name: string; message: string; approved: boolean; created_at: string };

export async function overview(): Promise<{ rsvps: AdminRsvp[]; wishes: AdminWish[] }> {
  const { data, error } = await db().rpc("admin_overview", { p_secret: secret() });
  if (error) throw new Error(error.message);
  return data as { rsvps: AdminRsvp[]; wishes: AdminWish[] };
}

export async function setWish(id: string, approved: boolean, remove = false) {
  const { error } = await db().rpc("admin_set_wish", { p_secret: secret(), p_id: id, p_approved: approved, p_delete: remove });
  if (error) throw new Error(error.message);
}
