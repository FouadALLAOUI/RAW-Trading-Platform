"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/session";
import { updateWorkspacePreferences, type WorkspacePreferences } from "@/lib/users";

export async function saveWorkspacePreferencesAction(preferences: WorkspacePreferences) {
  const session = await getSession();
  if (!session?.email) {
    throw new Error("Unauthorized");
  }

  await updateWorkspacePreferences(session.email, preferences);
  revalidatePath("/workspace");
  return { success: true } as const;
}
