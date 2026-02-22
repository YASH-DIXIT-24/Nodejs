/**
 * ============================================
 *  02 - Promise Chaining
 * ============================================
 *
 * Promise chaining allows you to run multiple async
 * operations in sequence, where each step depends on
 * the result of the previous step.
 *
 * Key Concepts:
 *  - Each .then() returns a NEW promise
 *  - Returning a value in .then() passes it to the next .then()
 *  - Returning a Promise in .then() waits for it to resolve
 *  - A single .catch() at the end catches errors from ANY step
 */

// ──────────────────────────────────────────────
// Example 1: Simple chaining - passing values
// ──────────────────────────────────────────────

console.log("=== Example 1: Simple Chaining ===\n");

const getNumber = new Promise((resolve) => {
  resolve(10);
});

getNumber
  .then((num) => {
    console.log("Step 1: Got", num);
    return num * 2; // returns 20
  })
  .then((num) => {
    console.log("Step 2: Doubled to", num);
    return num + 5; // returns 25
  })
  .then((num) => {
    console.log("Step 3: Added 5, final value:", num);
  });

// ──────────────────────────────────────────────
// Example 2: Real-world scenario - User flow
// ──────────────────────────────────────────────

console.log("\n=== Example 2: User Login Flow ===\n");

function authenticateUser(username) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (username === "yash") {
        resolve({ userId: 101, username: "yash" });
      } else {
        reject("Authentication failed: user not found");
      }
    }, 500);
  });
}

function fetchUserProfile(user) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ...user,
        name: "Yash Dixit",
        email: "yash@example.com",
      });
    }, 500);
  });
}

function fetchUserOrders(profile) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        user: profile.name,
        orders: ["Order #1001", "Order #1002", "Order #1003"],
      });
    }, 500);
  });
}

// Chain: Authenticate → Get Profile → Get Orders
authenticateUser("yash")
  .then((user) => {
    console.log("✅ Authenticated:", user.username);
    return fetchUserProfile(user); // returns a Promise
  })
  .then((profile) => {
    console.log("✅ Profile loaded:", profile.name, "-", profile.email);
    return fetchUserOrders(profile); // returns a Promise
  })
  .then((orderData) => {
    console.log("✅ Orders for", orderData.user + ":");
    orderData.orders.forEach((order) => console.log("   •", order));
  })
  .catch((error) => {
    // Catches errors from ANY step in the chain
    console.log("❌ Error:", error);
  });

// ──────────────────────────────────────────────
// Example 3: Error in the middle of a chain
// ──────────────────────────────────────────────

console.log("\n=== Example 3: Error Mid-Chain ===\n");

Promise.resolve(1)
  .then((val) => {
    console.log("Chain step 1:", val);
    return val + 1;
  })
  .then((val) => {
    console.log("Chain step 2:", val);
    throw new Error("💥 Something broke at step 2!"); // Error here
    // Everything below is skipped
  })
  .then((val) => {
    // This will NOT run
    console.log("Chain step 3:", val);
  })
  .catch((error) => {
    console.log("Caught error:", error.message);
  })
  .then(() => {
    // This WILL run - chain continues after catch
    console.log("Chain continues after catch! 🔄");
  });
