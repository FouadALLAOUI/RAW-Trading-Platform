import { cookies } from "next/headers";

export type Session = {
  email: string;
  name?: string;
};

const SESSION_COOKIE = "raw_session";

export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  const store = cookieStore.get(SESSION_COOKIE)?.value;
  if (!store) {
    return null;
  }
  try {
    return JSON.parse(store) as Session;
  } catch {
    return null;
  }
}

export async function setSession(session: Session) {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, JSON.stringify(session), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}
