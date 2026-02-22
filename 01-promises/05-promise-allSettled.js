/**
 * ============================================
 *  05 - Promise.allSettled()
 * ============================================
 *
 * Promise.allSettled() waits for ALL promises to settle
 * (either resolve or reject) and returns an array of result objects.
 *
 * Key Differences from Promise.all():
 *  - Promise.all()        → FAILS FAST on first rejection
 *  - Promise.allSettled() → NEVER short-circuits, waits for everything
 *
 * Each result object has:
 *  - { status: "fulfilled", value: ... }   for resolved promises
 *  - { status: "rejected",  reason: ... }  for rejected promises
 *
 * Use Cases:
 *  - Batch operations where partial failure is acceptable
 *  - Sending notifications to multiple users
 *  - Running multiple independent tasks & reporting results
 */

// ──────────────────────────────────────────────
// Example 1: Basic usage - mix of success and failure
// ──────────────────────────────────────────────

console.log("=== Example 1: Basic allSettled ===\n");

const promises = [
  Promise.resolve("✅ Task 1 passed"),
  Promise.reject("❌ Task 2 failed"),
  Promise.resolve("✅ Task 3 passed"),
  Promise.reject("❌ Task 4 failed"),
];

Promise.allSettled(promises).then((results) => {
  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      console.log(`  Promise ${index + 1}: ${result.value}`);
    } else {
      console.log(`  Promise ${index + 1}: ${result.reason}`);
    }
  });
});

// ──────────────────────────────────────────────
// Example 2: Batch email sending
// ──────────────────────────────────────────────

console.log("\n=== Example 2: Batch Email Sender ===\n");

function sendEmail(to) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate: some emails fail randomly
      if (to.includes("invalid")) {
        reject(`Failed to send to ${to}: invalid address`);
      } else {
        resolve(`Email sent to ${to}`);
      }
    }, Math.random() * 1000);
  });
}

const emailJobs = [
  sendEmail("alice@example.com"),
  sendEmail("invalid-email"),
  sendEmail("bob@example.com"),
  sendEmail("invalid@broken"),
  sendEmail("charlie@example.com"),
];

Promise.allSettled(emailJobs).then((results) => {
  const succeeded = results.filter((r) => r.status === "fulfilled");
  const failed = results.filter((r) => r.status === "rejected");

  console.log(`📧 Email Report:`);
  console.log(`   ✅ Sent: ${succeeded.length}`);
  console.log(`   ❌ Failed: ${failed.length}`);

  if (failed.length > 0) {
    console.log("\n   Failed deliveries:");
    failed.forEach((f) => console.log(`     • ${f.reason}`));
  }
});

// ──────────────────────────────────────────────
// Example 3: Comparison - Promise.all vs Promise.allSettled
// ──────────────────────────────────────────────

console.log("\n=== Example 3: all() vs allSettled() ===\n");

const mixedPromises = [
  new Promise((resolve) => setTimeout(() => resolve("A"), 100)),
  new Promise((_, reject) => setTimeout(() => reject("B failed"), 200)),
  new Promise((resolve) => setTimeout(() => resolve("C"), 300)),
];

// Promise.all → stops at first failure
Promise.all([...mixedPromises])
  .then((results) => console.log("Promise.all results:", results))
  .catch((error) => console.log("Promise.all caught:", error, "(C result is lost!)"));

// Promise.allSettled → gets everything
Promise.allSettled([...mixedPromises]).then((results) => {
  console.log("Promise.allSettled results:");
  results.forEach((r) => {
    const detail = r.status === "fulfilled" ? r.value : r.reason;
    console.log(`   ${r.status}: ${detail}`);
  });
});

// ──────────────────────────────────────────────
// Example 4: Health check on multiple services
// ──────────────────────────────────────────────

console.log("\n=== Example 4: Service Health Check ===\n");

function checkService(name, isHealthy, latency) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isHealthy) {
        resolve({ service: name, status: "healthy", latency: `${latency}ms` });
      } else {
        reject({ service: name, status: "down", error: "Connection refused" });
      }
    }, latency);
  });
}

Promise.allSettled([
  checkService("Database", true, 50),
  checkService("Cache (Redis)", false, 100),
  checkService("Auth Service", true, 75),
  checkService("Email Service", false, 200),
  checkService("Storage (S3)", true, 150),
]).then((results) => {
  console.log("🏥 Service Health Report:\n");

  results.forEach((result) => {
    if (result.status === "fulfilled") {
      const { service, latency } = result.value;
      console.log(`   ✅ ${service} - Healthy (${latency})`);
    } else {
      const { service, error } = result.reason;
      console.log(`   ❌ ${service} - DOWN (${error})`);
    }
  });
});
