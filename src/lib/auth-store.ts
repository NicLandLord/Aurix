import "server-only";

import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

export type StoredUser = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: "admin" | "member";
  subscriptionTier: "starter" | "professional" | "enterprise";
  createdAt: string;
};

type AuthStore = {
  users: StoredUser[];
};

const storeDirectory = path.join(process.cwd(), "data");
const storePath = path.join(storeDirectory, "auth-store.json");

async function ensureStoreFile() {
  await mkdir(storeDirectory, { recursive: true });

  try {
    await readFile(storePath, "utf8");
  } catch {
    await writeFile(
      storePath,
      JSON.stringify(
        {
          users: [],
        },
        null,
        2,
      ),
      "utf8",
    );
  }
}

async function readStore(): Promise<AuthStore> {
  await ensureStoreFile();
  const content = await readFile(storePath, "utf8");
  return JSON.parse(content) as AuthStore;
}

async function writeStore(store: AuthStore) {
  await ensureStoreFile();
  const tempPath = `${storePath}.tmp`;

  await writeFile(tempPath, JSON.stringify(store, null, 2), "utf8");
  await rename(tempPath, storePath);
}

export async function findUserByEmail(email: string) {
  const store = await readStore();
  return store.users.find((user) => user.email === email) ?? null;
}

export async function findUserById(id: string) {
  const store = await readStore();
  return store.users.find((user) => user.id === id) ?? null;
}

export async function insertUser(user: StoredUser) {
  const store = await readStore();
  store.users.push(user);
  await writeStore(store);
}
