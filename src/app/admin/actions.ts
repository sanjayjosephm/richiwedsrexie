"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { endSession, isAdmin, passcodeMatches, setWish, startSession } from "@/lib/admin";

export async function login(_prev: { error?: string } | undefined, form: FormData) {
  const code = String(form.get("passcode") ?? "");
  // small delay blunts guessing
  await new Promise((r) => setTimeout(r, 600));
  if (!passcodeMatches(code)) return { error: "That passcode isn't right." };
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin");
}

export async function moderateWish(id: string, action: "approve" | "hide" | "delete") {
  if (!(await isAdmin())) redirect("/admin");
  await setWish(id, action === "approve", action === "delete");
  revalidatePath("/admin");
  revalidatePath("/");
}
