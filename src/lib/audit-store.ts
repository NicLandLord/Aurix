import "server-only";

import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { AuditRecord } from "@/lib/audits";

type AuditStore = {
  audits: AuditRecord[];
};

const storeDirectory = path.join(process.cwd(), "data");
const storePath = path.join(storeDirectory, "audit-store.json");

async function ensureStoreFile() {
  await mkdir(storeDirectory, { recursive: true });

  try {
    await readFile(storePath, "utf8");
  } catch {
    await writeFile(
      storePath,
      JSON.stringify(
        {
          audits: [],
        } satisfies AuditStore,
        null,
        2,
      ),
      "utf8",
    );
  }
}

async function readStore(): Promise<AuditStore> {
  await ensureStoreFile();
  const content = await readFile(storePath, "utf8");
  return JSON.parse(content) as AuditStore;
}

async function writeStore(store: AuditStore) {
  await ensureStoreFile();
  const tempPath = `${storePath}.tmp`;
  await writeFile(tempPath, JSON.stringify(store, null, 2), "utf8");
  await rename(tempPath, storePath);
}

export async function listAuditsForUser(userId: string) {
  const store = await readStore();
  return store.audits
    .filter((audit) => audit.userId === userId)
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt));
}

export async function getAuditBySlugForUser(slug: string, userId: string) {
  const audits = await listAuditsForUser(userId);
  return audits.find((audit) => audit.slug === slug) ?? null;
}

export async function insertAudit(audit: AuditRecord) {
  const store = await readStore();
  store.audits.unshift(audit);
  await writeStore(store);
  return audit;
}
