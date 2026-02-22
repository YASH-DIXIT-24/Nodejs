/**
 * ============================================
 *  06 - Promise.any()
 * ============================================
 *
 * Promise.any() takes an array of promises and returns
 * the FIRST promise that FULFILLS (resolves successfully).
 *
 * Key Behavior:
 *  ✅ Resolves with the first successful result
 *  ❌ Rejects ONLY if ALL promises reject
 *     → throws AggregateError (contains all rejection reasons)
 *
 * Comparison with Promise.race():
 *  - race()  → first to SETTLE (resolve OR reject)
 *  - any()   → first to FULFILL (only resolves)
 *
 * Use Cases:
 *  - Fetching from multiple CDNs (use first success)
 *  - Redundant API calls for reliability
 *  - Finding the first available resource
 */

// ──────────────────────────────────────────────
// Example 1: First success wins (failures ignored)
// ──────────────────────────────────────────────

console.log("=== Example 1: First Success Wins ===\n");

const promises = [
  new Promise((_, reject) => setTimeout(() => reject("❌ Server 1 down"), 100)),
  new Promise((_, reject) => setTimeout(() => reject("❌ Server 2 down"), 200)),
  new Promise((resolve) => setTimeout(() => resolve("✅ Server 3 responded!"), 300)),
  new Promise((resolve) => setTimeout(() => resolve("✅ Server 4 responded!"), 400)),
];

Promise.any(promises)
  .then((firstSuccess) => {
    console.log("First successful response:", firstSuccess);
    // Output: Server 3 (first to RESOLVE, even though 1 & 2 settled earlier)
  })
  .catch((error) => {
    console.log("All failed:", error);
  });

// ──────────────────────────────────────────────
// Example 2: ALL promises reject → AggregateError
// ──────────────────────────────────────────────

console.log("\n=== Example 2: All Fail → AggregateError ===\n");

const allFailing = [
  Promise.reject("Error from API 1"),
  Promise.reject("Error from API 2"),
  Promise.reject("Error from API 3"),
];

Promise.any(allFailing)
  .then((result) => {
    console.log("Result:", result);
  })
  .catch((error) => {
    console.log("Type:", error.constructor.name); // AggregateError
    console.log("Message:", error.message);
    console.log("Individual errors:");
    error.errors.forEach((err, i) => {
      console.log(`   ${i + 1}. ${err}`);
    });
  });

// ──────────────────────────────────────────────
// Example 3: CDN fallback pattern
// ──────────────────────────────────────────────

console.log("\n=== Example 3: CDN Fallback ===\n");

function fetchFromCDN(cdnName, latency, shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(`${cdnName}: Connection timeout`);
      } else {
        resolve({
          cdn: cdnName,
          data: "📦 asset-bundle.js (250KB)",
          latency: `${latency}ms`,
        });
      }
    }, latency);
  });
}

Promise.any([
  fetchFromCDN("CloudFlare", 100, true),    // Fails
  fetchFromCDN("AWS CloudFront", 150),       // Succeeds (fastest success)
  fetchFromCDN("Google CDN", 200),           // Succeeds (slower)
  fetchFromCDN("Azure CDN", 300, true),      // Fails
])
  .then((result) => {
    console.log("🎉 Asset loaded from:", result.cdn);
    console.log("   Data:", result.data);
    console.log("   Latency:", result.latency);
  })
  .catch((error) => {
    console.log("⚠️  All CDNs failed! Showing offline page...");
    console.log("   Errors:", error.errors);
  });

// ──────────────────────────────────────────────
// Example 4: race() vs any() comparison
// ──────────────────────────────────────────────

console.log("\n=== Example 4: race() vs any() ===\n");

const testPromises = [
  new Promise((_, reject) => setTimeout(() => reject("Fast failure"), 100)),
  new Promise((resolve) => setTimeout(() => resolve("Slow success"), 500)),
];

// Promise.race → first to settle wins (the rejection at 100ms)
Promise.race([...testPromises])
  .then((val) => console.log("race() resolved:", val))
  .catch((err) => console.log("race() rejected:", err, "← rejection won the race!"));

// Promise.any → first to fulfill wins (the resolve at 500ms)
Promise.any([...testPromises])
  .then((val) => console.log("any()  resolved:", val, "← ignores earlier rejection!"))
  .catch((err) => console.log("any()  rejected:", err));
