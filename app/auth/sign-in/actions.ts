"use server";

import { auth } from "@/lib/auth/server";
import { db } from "@/lib/db";
import { whitelist } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

export async function signInWithEmail(
  _prevState: { error: string } | null,
  formData: FormData
) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  // Whitelist check
  const allowed = await db
    .select()
    .from(whitelist)
    .where(eq(whitelist.email, email.toLowerCase().trim()))
    .limit(1);

  if (allowed.length === 0) {
    return { error: "Your email is not authorized. Contact the administrator." };
  }

  const { error } = await auth.signIn.email({
    email,
    password,
  });

  if (error) {
    return { error: error.message || "Failed to sign in. Please try again." };
  }

  redirect("/dashboard");
}
