# 📦 Topic 1: Promises

Promises are a way to handle asynchronous operations in JavaScript. A Promise represents a value that may be available now, in the future, or never.

## Files in this folder

| # | File | Concept |
|---|------|---------|
| 1 | `01-basic-promise.js` | Creating & consuming promises, resolve/reject, .then/.catch/.finally |
| 2 | `02-promise-chaining.js` | Chaining multiple `.then()` calls, returning values between chains |
| 3 | `03-promise-all.js` | Running multiple promises in parallel, fails if ANY rejects |
| 4 | `04-promise-race.js` | Returns the result of the FIRST settled promise (resolve or reject) |
| 5 | `05-promise-allSettled.js` | Waits for ALL promises to settle, never short-circuits |
| 6 | `06-promise-any.js` | Returns the FIRST fulfilled promise, ignores rejections |

## Promise States

```
┌──────────┐
│ Pending  │  ── Initial state
└────┬─────┘
     │
     ├──→  Fulfilled (Resolved)  ✅
     │
     └──→  Rejected              ❌
```

## Quick Reference

| Method | Resolves When | Rejects When |
|--------|--------------|--------------|
| `Promise.all` | ALL fulfill | ANY rejects |
| `Promise.race` | FIRST settles | FIRST settles (if rejected) |
| `Promise.allSettled` | ALL settle | Never rejects |
| `Promise.any` | FIRST fulfills | ALL reject |

## How to Run

```bash
node 01-basic-promise.js
node 02-promise-chaining.js
# ... and so on
```
