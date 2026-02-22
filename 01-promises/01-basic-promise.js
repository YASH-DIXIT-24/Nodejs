/**
 * ============================================
 *  01 - Basic Promise
 * ============================================
 *
 * A Promise is an object representing the eventual
 * completion or failure of an asynchronous operation.
 *
 * Key Concepts:
 *  - Creating a new Promise with `new Promise()`
 *  - resolve() → marks the promise as fulfilled
 *  - reject()  → marks the promise as rejected
 *  - .then()   → runs when promise is fulfilled
 *  - .catch()  → runs when promise is rejected
 *  - .finally()→ runs regardless of outcome
 */

// ──────────────────────────────────────────────
// Example 1: A simple resolved promise
// ──────────────────────────────────────────────

const simplePromise = new Promise((resolve, reject) => {
  // Simulate an async operation (e.g., fetching data)
  setTimeout(() => {
    resolve("✅ Data fetched successfully!");
  }, 1000);
});

simplePromise
  .then((result) => {
    console.log("Example 1:", result);
  })
  .catch((error) => {
    console.log("Example 1 Error:", error);
  });

// ──────────────────────────────────────────────
// Example 2: A rejected promise
// ──────────────────────────────────────────────

const failingPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("❌ Network error occurred!");
  }, 1500);
});

failingPromise
  .then((result) => {
    console.log("Example 2:", result);
  })
  .catch((error) => {
    console.log("Example 2:", error); // This will run
  });

// ──────────────────────────────────────────────
// Example 3: Using .finally()
// ──────────────────────────────────────────────

const promiseWithFinally = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Data loaded");
  }, 2000);
});

promiseWithFinally
  .then((result) => {
    console.log("Example 3:", result);
  })
  .catch((error) => {
    console.log("Example 3 Error:", error);
  })
  .finally(() => {
    console.log("Example 3: 🏁 Finally block always runs (cleanup, hide loader, etc.)");
  });

// ──────────────────────────────────────────────
// Example 4: Promise with conditional resolve/reject
// ──────────────────────────────────────────────

function checkAge(age) {
  return new Promise((resolve, reject) => {
    if (age >= 18) {
      resolve(`✅ Age ${age}: Access granted`);
    } else {
      reject(`❌ Age ${age}: Access denied - must be 18+`);
    }
  });
}

// Test with valid age
checkAge(25)
  .then((msg) => console.log("Example 4a:", msg))
  .catch((err) => console.log("Example 4a:", err));

// Test with invalid age
checkAge(15)
  .then((msg) => console.log("Example 4b:", msg))
  .catch((err) => console.log("Example 4b:", err));

// ──────────────────────────────────────────────
// Example 5: Promise.resolve() & Promise.reject() shortcuts
// ──────────────────────────────────────────────

// Immediately resolved
Promise.resolve("Instant value").then((val) => {
  console.log("Example 5a:", val);
});

// Immediately rejected
Promise.reject("Instant error").catch((err) => {
  console.log("Example 5b:", err);
});
