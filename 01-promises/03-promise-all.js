/**
 * ============================================
 *  03 - Promise.all()
 * ============================================
 *
 * Promise.all() takes an array of promises and returns
 * a single promise that:
 *  ✅ RESOLVES when ALL promises fulfill → returns array of results
 *  ❌ REJECTS as soon as ANY ONE promise rejects → returns that error
 *
 * Use Case: When you need ALL results to proceed
 *  - Fetching data from multiple APIs simultaneously
 *  - Loading multiple resources before rendering
 *  - Running independent database queries in parallel
 */

// Helper: simulate an API call with delay
function fetchData(source, delay, shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(`❌ Failed to fetch from ${source}`);
      } else {
        resolve(`✅ Data from ${source}`);
      }
    }, delay);
  });
}

// ──────────────────────────────────────────────
// Example 1: All promises succeed
// ──────────────────────────────────────────────

console.log("=== Example 1: All Succeed ===\n");

const apiCalls = [
  fetchData("Users API", 1000),
  fetchData("Products API", 500),
  fetchData("Orders API", 800),
];

Promise.all(apiCalls)
  .then((results) => {
    console.log("All APIs responded:");
    results.forEach((result) => console.log("  ", result));
    console.log("  Total results:", results.length);
  })
  .catch((error) => {
    console.log("Error:", error);
  });

// ──────────────────────────────────────────────
// Example 2: One promise fails → entire Promise.all rejects
// ──────────────────────────────────────────────

console.log("\n=== Example 2: One Fails (Fail-Fast) ===\n");

const mixedCalls = [
  fetchData("Users API", 1000),
  fetchData("Products API", 500, true), // This will fail!
  fetchData("Orders API", 800),
];

Promise.all(mixedCalls)
  .then((results) => {
    // This won't run because one promise rejects
    console.log("Results:", results);
  })
  .catch((error) => {
    console.log("Promise.all rejected:", error);
    console.log("⚠️  Note: Other promises still ran, but results are discarded");
  });

// ──────────────────────────────────────────────
// Example 3: Practical - Loading a dashboard
// ──────────────────────────────────────────────

console.log("\n=== Example 3: Dashboard Loader ===\n");

function fetchUserStats() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ totalUsers: 1500, activeUsers: 320 }), 600);
  });
}

function fetchRevenueData() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ monthly: "$12,500", yearly: "$150,000" }), 800);
  });
}

function fetchRecentOrders() {
  return new Promise((resolve) => {
    setTimeout(
      () =>
        resolve([
          { id: 1, item: "Laptop", amount: "$999" },
          { id: 2, item: "Phone", amount: "$699" },
        ]),
      400
    );
  });
}

// Load all dashboard data in parallel
const startTime = Date.now();

Promise.all([fetchUserStats(), fetchRevenueData(), fetchRecentOrders()])
  .then(([stats, revenue, orders]) => {
    // Destructuring the results array
    const elapsed = Date.now() - startTime;

    console.log(`Dashboard loaded in ${elapsed}ms (parallel, not ${600 + 800 + 400}ms sequential!)`);
    console.log("\n📊 User Stats:", stats);
    console.log("💰 Revenue:", revenue);
    console.log("📦 Recent Orders:", orders);
  })
  .catch((error) => {
    console.log("Failed to load dashboard:", error);
  });

// ──────────────────────────────────────────────
// Example 4: Promise.all with non-promise values
// ──────────────────────────────────────────────

console.log("\n=== Example 4: Mixed Values ===\n");

// Non-promise values are automatically wrapped in Promise.resolve()
Promise.all([
  42,                          // plain value
  "hello",                     // plain string
  Promise.resolve("world"),    // already resolved promise
  fetchData("API", 300),       // actual async promise
]).then((results) => {
  console.log("Mixed results:", results);
  // Output: [42, "hello", "world", "✅ Data from API"]
});
