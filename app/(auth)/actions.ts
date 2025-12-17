"use server";

import { redirect } from "next/navigation";
import { addUser, findUserByEmail, verifyCredentials } from "@/lib/users";
import { clearSession, setSession } from "@/lib/session";
import { revalidatePath } from "next/cache";

export type AuthActionState = {
  error?: string;
};

function sanitizeField(value: FormDataEntryValue | null) {
  if (typeof value !== "string") {
    return "";
  }
  return value.trim();
}

export async function registerAction(_prevState: AuthActionState | undefined, formData: FormData) {
  const name = sanitizeField(formData.get("name"));
  const email = sanitizeField(formData.get("email")).toLowerCase();
  const password = sanitizeField(formData.get("password"));
  const firm = sanitizeField(formData.get("firm"));

  if (!name || !email || !password) {
    return { error: "Please complete all required fields." };
  }

  if (await findUserByEmail(email)) {
    return { error: "That email is already registered." };
  }

  await addUser({
    name,
    email,
    password,
    firm,
  });

  await setSession({ email, name: firm || name });
  revalidatePath("/");
  redirect("/");
}

export async function loginAction(_prevState: AuthActionState | undefined, formData: FormData) {
  const email = sanitizeField(formData.get("email"));
  const password = sanitizeField(formData.get("password"));

  if (!email || !password) {
    return { error: "Enter both email and password." };
  }

  const user = await verifyCredentials(email.toLowerCase(), password);
  if (!user) {
    return { error: "Invalid credentials. Please try again." };
  }

  await setSession({ email: user.email, name: user.name });
  revalidatePath("/");
  redirect("/");
}

export async function logoutAction() {
  await clearSession();
  revalidatePath("/");
}
