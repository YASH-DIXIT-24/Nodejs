/**
 * ============================================
 *  04 - Promise.race()
 * ============================================
 *
 * Promise.race() takes an array of promises and returns
 * the result of the FIRST promise that settles (resolves OR rejects).
 *
 * Key Behavior:
 *  - Returns whichever promise finishes first
 *  - If the first to settle resolves → race resolves
 *  - If the first to settle rejects → race rejects
 *  - Other promises still run, but their results are ignored
 *
 * Use Cases:
 *  - Timeouts for network requests
 *  - Fastest response from multiple servers
 *  - Performance optimization (first cache hit)
 */

// ──────────────────────────────────────────────
// Example 1: Basic race - fastest wins
// ──────────────────────────────────────────────

console.log("=== Example 1: Fastest Wins ===\n");

const slow = new Promise((resolve) => {
  setTimeout(() => resolve("🐢 Slow (3s)"), 3000);
});

const medium = new Promise((resolve) => {
  setTimeout(() => resolve("🐇 Medium (2s)"), 2000);
});

const fast = new Promise((resolve) => {
  setTimeout(() => resolve("⚡ Fast (1s)"), 1000);
});

Promise.race([slow, medium, fast]).then((winner) => {
  console.log("Winner:", winner); // ⚡ Fast (1s)
});

// ──────────────────────────────────────────────
// Example 2: Timeout pattern (most common use case)
// ──────────────────────────────────────────────

console.log("\n=== Example 2: Request Timeout ===\n");

function fetchWithTimeout(url, timeoutMs) {
  const fetchPromise = new Promise((resolve) => {
    // Simulating a slow API call
    setTimeout(() => {
      resolve({ status: 200, data: `Response from ${url}` });
    }, 2000); // Takes 2 seconds
  });

  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error(`⏰ Request to ${url} timed out after ${timeoutMs}ms`));
    }, timeoutMs);
  });

  return Promise.race([fetchPromise, timeoutPromise]);
}

// Test 1: Timeout is longer than fetch → succeeds
fetchWithTimeout("https://api.example.com/data", 3000)
  .then((response) => console.log("✅ Success:", response))
  .catch((error) => console.log("❌", error.message));

// Test 2: Timeout is shorter than fetch → times out
fetchWithTimeout("https://api.slow-server.com/data", 1000)
  .then((response) => console.log("✅ Success:", response))
  .catch((error) => console.log("❌", error.message));

// ──────────────────────────────────────────────
// Example 3: First rejection wins the race
// ──────────────────────────────────────────────

console.log("\n=== Example 3: Rejection Wins ===\n");

const okPromise = new Promise((resolve) => {
  setTimeout(() => resolve("I'm fine"), 2000);
});

const failFast = new Promise((_, reject) => {
  setTimeout(() => reject("💥 I failed first!"), 500);
});

Promise.race([okPromise, failFast])
  .then((result) => console.log("Result:", result))
  .catch((error) => console.log("Race rejected:", error));

// ──────────────────────────────────────────────
// Example 4: Fastest server response
// ──────────────────────────────────────────────

console.log("\n=== Example 4: Fastest Server ===\n");

function queryServer(serverName, responseTime) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        server: serverName,
        responseTime: `${responseTime}ms`,
        data: `Result from ${serverName}`,
      });
    }, responseTime);
  });
}

Promise.race([
  queryServer("US-East", 150),
  queryServer("EU-West", 200),
  queryServer("Asia-Pacific", 100),
]).then((fastest) => {
  console.log("🏆 Fastest server responded:");
  console.log(`   Server: ${fastest.server}`);
  console.log(`   Time: ${fastest.responseTime}`);
  console.log(`   Data: ${fastest.data}`);
});
