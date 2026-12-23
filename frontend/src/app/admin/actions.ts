"use server";

import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { supabaseAdmin } from "../../lib/supabaseAdmin";
import { createSession, destroySession } from "../../lib/session";

export async function loginAdmin(formData: FormData) {
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  if (!username || !password) {
    return { error: "Username and password are required" };
  }

  const { data: adminList, error: dbError } = await supabaseAdmin
    .from("admins")
    .select("*")
    .eq("username", username);

  if (dbError) {
    return { error: dbError.message };
  }

  const admin = adminList?.[0];

  if (!admin) {
    return { error: "Invalid credentials" };
  }

  const dbPasswordHash = admin.password_hash || admin.passwordHash;

  if (!dbPasswordHash) {
    return { error: "Password hash missing in database" };
  }

  const isValid = await bcrypt.compare(password, dbPasswordHash);
  if (!isValid) {
    return { error: "Invalid credentials" };
  }

  await createSession(admin.id);

  redirect("/admin/dashboard");
}

export async function logoutAdmin() {
  await destroySession();
  redirect("/admin/login");
}
