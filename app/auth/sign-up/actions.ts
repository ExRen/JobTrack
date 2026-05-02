"use server";

import { auth } from "@/lib/auth/server";
import { db } from "@/lib/db";
import { whitelist } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

export async function signUpWithEmail(
  _prevState: { error: string } | null,
  formData: FormData
) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!name || !email || !password) {
    return { error: "All fields are required." };
  }

  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  // Whitelist check
  const allowed = await db
    .select()
    .from(whitelist)
    .where(eq(whitelist.email, email.toLowerCase().trim()))
    .limit(1);

  if (allowed.length === 0) {
    return {
      error: "Your email is not authorized to sign up. Contact the administrator.",
    };
  }

  const { error } = await auth.signUp.email({
    email,
    name,
    password,
  });

  if (error) {
    return { error: error.message || "Failed to create account." };
  }

  redirect("/dashboard");
}
