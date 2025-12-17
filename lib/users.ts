import { promises as fs } from "fs";
import path from "path";
import { randomUUID, createHash } from "crypto";

export type StoredUser = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  firm?: string;
  createdAt: string;
  workspacePreferences?: WorkspacePreferences;
};

export type WorkspacePreferences = {
  timeframe: string;
  layoutPreset: string;
  indicators: {
    MA: boolean;
    RSI: boolean;
    MACD: boolean;
  };
};

export const DEFAULT_WORKSPACE_PREFERENCES: WorkspacePreferences = {
  timeframe: "1H",
  layoutPreset: "Multi-asset execution",
  indicators: {
    MA: true,
    RSI: false,
    MACD: false,
  },
};

function resolveDBPath() {
  const override = process.env.DB_PATH_OVERRIDE;
  return override ? path.resolve(override) : path.join(process.cwd(), "db.json");
}

async function readDB(): Promise<{ users: StoredUser[] }> {
  try {
    const file = await fs.readFile(resolveDBPath(), "utf8");
    return JSON.parse(file) as { users: StoredUser[] };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      const initial = { users: [] as StoredUser[] };
      await fs.writeFile(resolveDBPath(), JSON.stringify(initial, null, 2), "utf8");
      return initial;
    }
    throw error;
  }
}

async function writeDB(data: { users: StoredUser[] }) {
  await fs.writeFile(resolveDBPath(), JSON.stringify(data, null, 2), "utf8");
}

export async function getUsers(): Promise<StoredUser[]> {
  const db = await readDB();
  return db.users;
}

export async function findUserByEmail(email: string) {
  const users = await getUsers();
  return users.find((user) => user.email.toLowerCase() === email.toLowerCase());
}

export function hashPassword(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export async function addUser(payload: { name: string; email: string; password: string; firm?: string }) {
  const db = await readDB();
  if (db.users.some((user) => user.email.toLowerCase() === payload.email.toLowerCase())) {
    throw new Error("Email already registered");
  }

  const newUser: StoredUser = {
    id: randomUUID(),
    name: payload.name,
    email: payload.email.toLowerCase(),
    passwordHash: hashPassword(payload.password),
    firm: payload.firm,
    createdAt: new Date().toISOString(),
    workspacePreferences: DEFAULT_WORKSPACE_PREFERENCES,
  };

  db.users.push(newUser);
  await writeDB(db);
  return newUser;
}

export async function getWorkspacePreferences(email: string) {
  const db = await readDB();
  const userIndex = db.users.findIndex((user) => user.email.toLowerCase() === email.toLowerCase());
  if (userIndex === -1) {
    throw new Error("User not found");
  }
  const user = db.users[userIndex];
  if (!user.workspacePreferences) {
    user.workspacePreferences = DEFAULT_WORKSPACE_PREFERENCES;
    db.users[userIndex] = user;
    await writeDB(db);
  }
  return user.workspacePreferences;
}

export async function updateWorkspacePreferences(email: string, preferences: WorkspacePreferences) {
  const db = await readDB();
  const userIndex = db.users.findIndex((user) => user.email.toLowerCase() === email.toLowerCase());
  if (userIndex === -1) {
    throw new Error("User not found");
  }
  db.users[userIndex] = {
    ...db.users[userIndex],
    workspacePreferences: preferences,
  };
  await writeDB(db);
  return db.users[userIndex];
}

export async function verifyCredentials(email: string, password: string) {
  const user = await findUserByEmail(email);
  if (!user) {
    return null;
  }
  const incomingHash = hashPassword(password);
  if (incomingHash !== user.passwordHash) {
    return null;
  }
  return user;
}
