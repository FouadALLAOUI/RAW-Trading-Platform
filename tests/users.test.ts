import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import path from "node:path";
import os from "node:os";

async function run() {
  const tempDir = await mkdtemp(path.join(os.tmpdir(), "raw-users-test-"));
  const dbPath = path.join(tempDir, "db.json");
  process.env.DB_PATH_OVERRIDE = dbPath;

  try {
    const { addUser, verifyCredentials } = await import("../lib/users");

    const created = await addUser({
      name: "Case Test",
      email: "UPPER@FIRM.IO",
      password: "super-secret",
      firm: "Raw Desk",
    });

    const login = await verifyCredentials("upper@firm.io", "super-secret");
    assert.ok(login, "Login should succeed with any email casing");
    assert.equal(login?.id, created.id, "Login should resolve the created user");

    const badPassword = await verifyCredentials("upper@firm.io", "wrong");
    assert.equal(badPassword, null, "Mismatched password should fail");

    console.log("users.test.ts passed");
  } finally {
    await rm(tempDir, { recursive: true, force: true });
    delete process.env.DB_PATH_OVERRIDE;
  }
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
