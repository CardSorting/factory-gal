/**
 * Verifies headless API authentication and caller context resolution.
 * Run: npx tsx scripts/verify-headless-api.mts
 */
import assert from "node:assert/strict";
import { requireApiUser } from "../src/lib/api/auth";
import { getUserCredits } from "../src/lib/credits";

async function runVerification() {
  console.log("Testing headless API caller resolution...");

  // 1. Default headless request
  const defaultAuth = await requireApiUser();
  assert.equal(defaultAuth.ok, true);
  if (defaultAuth.ok) {
    assert.equal(defaultAuth.user.uid, "headless");
    assert.equal(defaultAuth.user.email, "headless@api.local");
    console.log("ok - Default headless caller resolved:", defaultAuth.user.uid);
  }

  // 2. Headless request with custom client ID header
  const req = new Request("http://localhost:3000/api/avatar", {
    headers: { "x-client-id": "test-client-123" },
  });
  const customAuth = await requireApiUser(req);
  assert.equal(customAuth.ok, true);
  if (customAuth.ok) {
    assert.equal(customAuth.user.uid, "test-client-123");
    assert.equal(customAuth.user.email, "test-client-123@api.local");
    console.log("ok - Custom x-client-id resolved:", customAuth.user.uid);
  }

  // 3. Verify credit wallet initialized for headless caller
  const credits = getUserCredits("test-client-123");
  assert.ok(credits.creditsRemaining > 0);
  console.log("ok - Headless wallet initial balance:", credits.creditsRemaining);

  console.log("All headless API verification checks PASSED.");
}

runVerification().catch((err) => {
  console.error("FAIL:", err);
  process.exit(1);
});
